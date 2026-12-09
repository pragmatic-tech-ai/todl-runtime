import { test } from 'node:test'
import assert from 'node:assert/strict'

import { FakeStorage } from '../fake-storage.js'
import { ScopedStorage } from '../scoped-storage.js'
import {
    FileChangeKind, isLocalFileAccess, isStatStorage, isWatchableStorage,
    type FileChange, type FileStat, type IStorage, type StorageEntry,
} from '../storage.js'

// A capability-bearing stub that records the (already prefixed) paths it is called with.
class CapabilityStub implements IStorage
{
    public readonly Root = 'stub://root'
    public readonly Calls: string[] = []
    public readonly Sinks: ((change: FileChange) => void)[] = []

    public ReadText(): Promise<string> { return Promise.resolve('') }
    public ReadBytes(): Promise<Uint8Array> { return Promise.resolve(new Uint8Array()) }
    public WriteText(): Promise<void> { return Promise.resolve() }
    public WriteBytes(): Promise<void> { return Promise.resolve() }
    public Exists(): Promise<boolean> { return Promise.resolve(true) }
    public Delete(): Promise<void> { return Promise.resolve() }
    public CreateDirectory(): Promise<void> { return Promise.resolve() }
    public Rename(): Promise<void> { return Promise.resolve() }
    public List(): Promise<readonly StorageEntry[]> { return Promise.resolve([]) }

    public ResolveOsPath(path: string): string { this.Calls.push(`resolve:${path}`); return `/os/${path}` }
    public OpenExternal(path: string): Promise<void> { this.Calls.push(`open:${path}`); return Promise.resolve() }
    public Stat(path: string): Promise<FileStat>
    {
        this.Calls.push(`stat:${path}`)
        return Promise.resolve({ IsDirectory: false, Ino: '1', Dev: 'd', Size: 0, MtimeMs: 0 })
    }
    public Watch(path: string, sink: (change: FileChange) => void): () => void
    {
        this.Sinks.push(sink)
        this.Calls.push(`watch:${path}`)
        return () => { this.Calls.push(`unwatch:${path}`) }
    }
}

// A plain storage with none of the optional capabilities.
class PlainStub extends CapabilityStub
{
    constructor()
    {
        super()
        for (const name of ['ResolveOsPath', 'OpenExternal', 'Stat', 'Watch'])
        {
            Object.defineProperty(this, name, { value: undefined })
        }
    }
}

test('Of returns the inner storage unchanged for an empty or "." prefix', () => {
    const fake = new FakeStorage()
    assert.equal(ScopedStorage.Of(fake, ''), fake)
    assert.equal(ScopedStorage.Of(fake, '.'), fake)
})

test('each verb prepends the prefix', async () => {
    const fake = new FakeStorage()
    const scoped = ScopedStorage.Of(fake, 'app')

    await scoped.WriteText('model.todl', 'x')
    assert.equal(await fake.ReadText('app/model.todl'), 'x')
    assert.equal(await scoped.ReadText('model.todl'), 'x')
    assert.equal(await scoped.Exists('model.todl'), true)
    assert.equal(await scoped.Exists('nope'), false)

    await scoped.WriteBytes('b.bin', Uint8Array.from([65, 66]))
    assert.deepEqual([...await scoped.ReadBytes('b.bin')], [65, 66])
    assert.equal(await fake.Exists('app/b.bin'), true)

    assert.deepEqual((await scoped.List('')).map((e) => e.Name).sort(), ['b.bin', 'model.todl'])

    await scoped.Rename('model.todl', 'renamed.todl')
    assert.equal(await fake.Exists('app/renamed.todl'), true)
    assert.equal(await fake.Exists('app/model.todl'), false)

    await scoped.Delete('renamed.todl')
    assert.equal(await fake.Exists('app/renamed.todl'), false)
})

test('CreateDirectory("") creates the prefix directory', async () => {
    const fake = new FakeStorage()
    await ScopedStorage.Of(fake, 'app').CreateDirectory('')
    assert.equal(await fake.Exists('app'), true)
    assert.deepEqual(await fake.List(''), [{ Name: 'app', IsDirectory: true }])
})

test('Root is inner.Root joined with the prefix', () => {
    const fake = new FakeStorage('fake://sol')
    assert.equal(ScopedStorage.Of(fake, 'app').Root, 'fake://sol/app')
})

test('nested scoping composes', async () => {
    const fake = new FakeStorage()
    await fake.WriteText('a/b/f', 'deep')
    assert.equal(await ScopedStorage.Of(ScopedStorage.Of(fake, 'a'), 'b').ReadText('f'), 'deep')
})

test('capabilities are forwarded with the prefixed path', async () => {
    const stub = new CapabilityStub()
    const scoped = ScopedStorage.Of(stub, 'app')

    assert.ok(isLocalFileAccess(scoped))
    assert.ok(isStatStorage(scoped))
    assert.ok(isWatchableStorage(scoped))

    assert.equal(scoped.ResolveOsPath('f'), '/os/app/f')
    await scoped.OpenExternal('f')
    await scoped.Stat('f')
    const dispose = scoped.Watch('', () => { })
    dispose()

    assert.deepEqual(stub.Calls, ['resolve:app/f', 'open:app/f', 'stat:app/f', 'watch:app', 'unwatch:app'])
})

test('a backend without capabilities stays without them', () => {
    const scoped = ScopedStorage.Of(new PlainStub(), 'app')
    assert.equal(isWatchableStorage(scoped), false)
    assert.equal(isLocalFileAccess(scoped), false)
    assert.equal(isStatStorage(scoped), false)
})

test('only the capabilities the inner storage has are exposed', () => {
    const scoped = ScopedStorage.Of(new FakeStorage(), 'app')   // Fake: Stat + Watch, no local access
    assert.equal(isStatStorage(scoped), true)
    assert.equal(isWatchableStorage(scoped), true)
    assert.equal(isLocalFileAccess(scoped), false)
})

test('Watch strips the scope prefix from outbound change paths', () => {
    const stub = new CapabilityStub()
    const scoped = ScopedStorage.Of(stub, 'app')
    assert.ok(isWatchableStorage(scoped))
    const received: FileChange[] = []
    scoped.Watch('', (c) => received.push(c))

    const emit = (Path: string) => stub.Sinks[0]({ Kind: FileChangeKind.Added, Path, IsDirectory: true })
    emit('app/x')
    emit('app')
    emit('application/y')

    assert.deepEqual(received.map((c) => c.Path), ['x', '', 'application/y'])
    assert.ok(received.every((c) => c.Kind === FileChangeKind.Added && c.IsDirectory))
})

test('nested scoping over a capable backend still reports capabilities', () => {
    const nested = ScopedStorage.Of(ScopedStorage.Of(new CapabilityStub(), 'a'), 'b')
    assert.ok(isWatchableStorage(nested) && isLocalFileAccess(nested) && isStatStorage(nested))
})
