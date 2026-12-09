export { Observable, type PropertyChangedEventArgs } from './observable.js';
export { SettingDefinition, SettingKind } from './setting-definition.js';
export { Signal, Disposable, CompositeDisposable, type IDisposable, type SignalLifecycle } from './signal.js';
export {
    Ask,
    ConfirmAsk,
    PickFolderAsk,
    PickFileAsk,
    PromptTextAsk,
    ChooseAsk,
    type FileFilter,
    type Choice,
    type IPromptService,
} from './prompt/ask.js';
export {
    type IStorage,
    type StorageEntry,
    type ILocalFileAccess,
    isLocalFileAccess,
    compareStorageEntries,
    type FileStat,
    type IStatStorage,
    isStatStorage,
    FileChangeKind,
    type FileChange,
    type IWatchableStorage,
    isWatchableStorage,
} from './storage/storage.js';
export { FakeStorage } from './storage/fake-storage.js';
export { ScopedStorage } from './storage/scoped-storage.js';
// NodeFsStorage is Node-only (node:fs/promises); it lives in the `/node` subpath
// entry (see ./node.ts), NOT this universal barrel — importing it here would pull
// node:fs into browser bundles (Vite externalizes it to a stub, breaking the build).
export {
    ObservableCollection,
    type CollectionChange,
    type CollectionChangeListener,
    type IReadOnlyObservableCollection,
} from './collections/observable-collection.js';
export { copyTree } from './storage/copy-tree.js';
export { OperatingSystem, EnvironmentKey, type IEnvironment } from './environment.js';
export { StorageProviderKey, type IStorageProvider } from './storage/storage-provider.js';
export { type IPropertyBagStore } from './property-bags/property-bag-store.js';
export { DurableApplicationStore, DurableApplicationStoreKey } from './property-bags/durable-application-store.js';
export { TransientSessionStore, TransientSessionStoreKey } from './property-bags/transient-session-store.js';
export {
    MapPropertyBag,
    type IPropertyBag,
    type IReadOnlyPropertyAccessor,
    type IPropertyAccessor,
    type PropertyAccessor,
} from './property-bag.js';
export {
    ServiceProvider,
    ServiceKey,
    ServiceLifetime,
    type IServiceProvider,
    type IServiceContainer,
    type ServiceConstructor,
    type ServiceToken,
    type ServiceFactory,
} from './services/service-provider.js';
export { ServiceBase } from './services/service-base.js';
export { HostKind } from './composition/host-kind.js';
export { Module, type IModule } from './composition/module.js';
export { CompositionRoot } from './composition/composition-root.js';
export { LazyCompositionRoot } from './composition/lazy-composition-root.js';
export { ModuleManifest } from './composition/module-manifest.js';
export { type ILazyModule } from './composition/lazy-module.js';
export { ActivationContext } from './composition/activation-context.js';
export { ModuleState, ModuleStateKind, ModuleStateProperty } from './composition/module-state.js';
export { HostKinds } from './composition/host-kinds.js';
export { CompositionError } from './composition/composition-error.js';
export { RootError } from './composition/root-error.js';
