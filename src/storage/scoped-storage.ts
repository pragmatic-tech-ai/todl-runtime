import {
    isLocalFileAccess, isStatStorage, isWatchableStorage,
    type FileChange, type FileStat, type IStorage, type StorageEntry,
} from './storage.js'

// ScopedStorage — a prefix-scoped view over another IStorage: every project-relative
// path is resolved under `prefix` in the inner storage, so a member living at a
// subpath of a larger (e.g. solution) storage sees it as its own root.
//
// Optional capabilities (watch / local file access / stat) are exposed ONLY when the
// inner storage has them, so the isWatchableStorage/isLocalFileAccess/isStatStorage
// feature tests on a ScopedStorage report exactly what the wrapped backend offers.
// They are attached per instance by Of(), never defined on the class itself.
export class ScopedStorage implements IStorage
{
    private static readonly Separator = '/'
    private static readonly EmptyPrefix = ''
    private static readonly CurrentDirPrefix = '.'
    private static readonly WatchKey = 'Watch'
    private static readonly ResolveOsPathKey = 'ResolveOsPath'
    private static readonly OpenExternalKey = 'OpenExternal'
    private static readonly StatKey = 'Stat'

    // Wrap `inner` under `prefix`; a root-level prefix ('' or '.') is a no-op.
    public static Of(inner: IStorage, prefix: string): IStorage
    {
        if (prefix === ScopedStorage.EmptyPrefix || prefix === ScopedStorage.CurrentDirPrefix) return inner
        const scoped = new ScopedStorage(inner, prefix)
        scoped.AttachCapabilities()
        return scoped
    }

    private constructor(private readonly inner: IStorage, private readonly prefix: string)
    {
    }

    public get Root(): string
    {
        return `${this.inner.Root}${ScopedStorage.Separator}${this.prefix}`
    }

    public ReadText(path: string): Promise<string>
    {
        return this.inner.ReadText(this.Prefixed(path))
    }

    public ReadBytes(path: string): Promise<Uint8Array>
    {
        return this.inner.ReadBytes(this.Prefixed(path))
    }

    public WriteText(path: string, content: string): Promise<void>
    {
        return this.inner.WriteText(this.Prefixed(path), content)
    }

    public WriteBytes(path: string, bytes: Uint8Array): Promise<void>
    {
        return this.inner.WriteBytes(this.Prefixed(path), bytes)
    }

    public Exists(path: string): Promise<boolean>
    {
        return this.inner.Exists(this.Prefixed(path))
    }

    public Delete(path: string): Promise<void>
    {
        return this.inner.Delete(this.Prefixed(path))
    }

    public CreateDirectory(path: string): Promise<void>
    {
        return this.inner.CreateDirectory(this.Prefixed(path))
    }

    public Rename(from: string, to: string): Promise<void>
    {
        return this.inner.Rename(this.Prefixed(from), this.Prefixed(to))
    }

    public List(path: string): Promise<readonly StorageEntry[]>
    {
        return this.inner.List(this.Prefixed(path))
    }

    // Resolve a scoped-relative path to the inner storage's path ('' → the prefix itself).
    private Prefixed(path: string): string
    {
        return path === ScopedStorage.EmptyPrefix ? this.prefix : this.prefix + ScopedStorage.Separator + path
    }

    // Inverse of Prefixed for outbound paths: strip the scope prefix on a segment
    // boundary; a path not under the prefix is left unchanged.
    private Unprefixed(path: string): string
    {
        if (path === this.prefix) return ScopedStorage.EmptyPrefix
        const under = this.prefix + ScopedStorage.Separator
        return path.startsWith(under) ? path.slice(under.length) : path
    }

    // Expose each optional capability on this instance iff the inner storage has it.
    private AttachCapabilities(): void
    {
        const inner = this.inner
        const target = this as unknown as Record<string, unknown>
        if (isWatchableStorage(inner))
        {
            target[ScopedStorage.WatchKey] = (path: string, sink: (change: FileChange) => void): (() => void) =>
                inner.Watch(this.Prefixed(path), (change) => sink({ ...change, Path: this.Unprefixed(change.Path) }))
        }
        if (isLocalFileAccess(inner))
        {
            target[ScopedStorage.ResolveOsPathKey] = (path: string): string => inner.ResolveOsPath(this.Prefixed(path))
            target[ScopedStorage.OpenExternalKey] = (path: string): Promise<void> => inner.OpenExternal(this.Prefixed(path))
        }
        if (isStatStorage(inner))
        {
            target[ScopedStorage.StatKey] = (path: string): Promise<FileStat> => inner.Stat(this.Prefixed(path))
        }
    }
}
