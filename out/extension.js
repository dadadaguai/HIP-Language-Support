"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.activate = activate;
exports.deactivate = deactivate;
const vscode = __importStar(require("vscode"));
// ─── Completion Item Factory ───────────────────────────────────────────
function kw(label, detail) {
    const item = new vscode.CompletionItem(label, vscode.CompletionItemKind.Keyword);
    item.detail = detail;
    return item;
}
function fn(label, detail) {
    const item = new vscode.CompletionItem(label, vscode.CompletionItemKind.Function);
    item.detail = detail;
    return item;
}
function ty(label, detail) {
    const item = new vscode.CompletionItem(label, vscode.CompletionItemKind.Struct);
    item.detail = detail;
    return item;
}
function cnst(label, detail) {
    const item = new vscode.CompletionItem(label, vscode.CompletionItemKind.Constant);
    item.detail = detail;
    return item;
}
function snippet(label, insertText, detail) {
    const item = new vscode.CompletionItem(label, vscode.CompletionItemKind.Snippet);
    item.insertText = insertText;
    item.detail = detail ?? 'Snippet';
    return item;
}
// ─── Keyword Data ──────────────────────────────────────────────────────
const hipCompletions = [
    // ── Modifiers (keyword.control.hip) ──────────────────────────────
    kw('__global__', '设备端执行，主机端调用的核函数修饰符'),
    kw('__device__', '设备端执行，仅设备端调用的函数修饰符'),
    kw('__host__', '主机端执行，仅主机端调用的函数修饰符'),
    kw('__noinline__', '提示编译器不内联'),
    kw('__forceinline__', '强制内联'),
    kw('__shared__', '共享内存变量（块内共享）'),
    kw('__constant__', '常量内存变量（只读，主机端设置）'),
    kw('__managed__', '统一内存变量（主机/设备均可访问）'),
    kw('__restrict__', '指针无别名提示'),
    // ── Kernel Launch ────────────────────────────────────────────────
    snippet('hipLaunchKernelGGL', new vscode.SnippetString('hipLaunchKernelGGL(${1:kernel}, ${2:dimGrid}, ${3:dimBlock}, ${4:sharedMem}, ${5:stream}, ${6:args...})'), 'HIP 核函数启动宏'),
    snippet('__launch_bounds__', new vscode.SnippetString('__launch_bounds__(${1:MAX_THREADS_PER_BLOCK}, ${2:MIN_WARPS_PER_EXECUTION_UNIT})'), '核函数启动边界限定'),
    fn('hipLaunchKernel', 'HIP 核函数启动'),
    fn('hipLaunchKernelExC', 'HIP 核函数启动（ExC）'),
    fn('hipLaunchAttributeCooperative', '协作式启动属性'),
    // ── Built-in Variables (constant.language.hip) ───────────────────
    cnst('threadIdx', '线程在块内的三维索引'),
    cnst('blockIdx', '块在网格中的三维索引'),
    cnst('blockDim', '每个块的线程维度'),
    cnst('gridDim', '网格的块维度'),
    cnst('warpSize', 'Warp/Wavefront 大小（DCU = 64）'),
    // HIP 宏式写法
    cnst('hipThreadIdx_x'), cnst('hipThreadIdx_y'), cnst('hipThreadIdx_z'),
    cnst('hipBlockIdx_x'), cnst('hipBlockIdx_y'), cnst('hipBlockIdx_z'),
    cnst('hipBlockDim_x'), cnst('hipBlockDim_y'), cnst('hipBlockDim_z'),
    cnst('hipGridDim_x'), cnst('hipGridDim_y'), cnst('hipGridDim_z'),
    // Memory copy direction
    cnst('hipMemcpyHostToDevice'),
    cnst('hipMemcpyDeviceToHost'),
    cnst('hipMemcpyDeviceToDevice'),
    cnst('hipMemcpyHostToHost'),
    cnst('hipMemcpyDefault'),
    // Host alloc flags
    cnst('hipHostAllocPortable'),
    cnst('hipHostAllocWriteCombined'),
    cnst('hipHostAllocMapped'),
    cnst('hipHostRegisterDefault'),
    cnst('hipHostRegisterPortable'),
    cnst('hipHostRegisterMapped'),
    // Error codes
    cnst('hipSuccess'),
    cnst('hipErrorOutOfMemory'),
    // Predefined macros
    cnst('__HIP_PLATFORM_AMD__'),
    cnst('HIP_ARCH_HAS_WARP_VOTE'),
    cnst('hasWarpVote'),
    cnst('AMD_LOG_LEVEL'),
    // ── Types (storage.type.hip) ─────────────────────────────────────
    ty('dim3', '三维维度类型'),
    ty('uint3', '三维无符号整数类型'),
    ty('hipError_t'),
    ty('hipStream_t'),
    ty('hipEvent_t'),
    ty('hipDeviceProp_t'),
    ty('hipMemcpyKind'),
    ty('hipGraph_t'),
    ty('hipGraphNode_t'),
    ty('hipGraphExec_t'),
    ty('hipKernelNodeParams'),
    // ── Vector types ─────────────────────────────────────────────────
    ...[1, 2, 3, 4].flatMap(n => [
        ty(`char${n}`), ty(`uchar${n}`),
        ty(`short${n}`), ty(`ushort${n}`),
        ty(`int${n}`), ty(`uint${n}`),
        ty(`long${n}`), ty(`ulong${n}`),
        ty(`longlong${n}`),
        ty(`float${n}`), ty(`double${n}`),
    ]),
    // ── Vector constructors ──────────────────────────────────────────
    ...['char', 'uchar', 'short', 'ushort', 'int', 'uint', 'long', 'ulong', 'longlong', 'float', 'double']
        .flatMap(t => [1, 2, 3, 4].map(n => fn(`make_${t}${n}`, `构造 ${t}${n} 向量`))),
    // ── Device Built-in Functions ────────────────────────────────────
    fn('__syncthreads', '块内线程同步（栅栏）'),
    fn('__syncthreads_count', '同步并统计断言为真的线程数'),
    fn('__syncthreads_and', '同步并逻辑与归约'),
    fn('__syncthreads_or', '同步并逻辑或归约'),
    fn('__threadfence', '全局内存栅栏'),
    fn('__threadfence_block', '块级内存栅栏'),
    fn('__threadfence_system', '系统级内存栅栏'),
    fn('__all', '投票：所有线程断言为真'),
    fn('__any', '投票：任意线程断言为真'),
    fn('__ballot', '投票：返回线程掩码（DCU 返回 64 位）'),
    // ── Warp Shuffle ─────────────────────────────────────────────────
    snippet('__shfl', new vscode.SnippetString('__shfl(${1:var}, ${2:lane}, ${3:warpSize})'), '洗牌：广播 lane 的值'),
    snippet('__shfl_up', new vscode.SnippetString('__shfl_up(${1:var}, ${2:delta}, ${3:warpSize})'), '洗牌：向上偏移 delta'),
    snippet('__shfl_down', new vscode.SnippetString('__shfl_down(${1:var}, ${2:delta}, ${3:warpSize})'), '洗牌：向下偏移 delta'),
    snippet('__shfl_xor', new vscode.SnippetString('__shfl_xor(${1:var}, ${2:laneMask}, ${3:warpSize})'), '洗牌：按 XOR 掩码交换'),
    // ── Atomic Functions ─────────────────────────────────────────────
    ...['Add', 'Sub', 'Exch', 'Min', 'Max', 'Inc', 'Dec', 'CAS', 'And', 'Or', 'Xor'].flatMap(op => [
        fn(`atomic${op}`, `原子${op}操作`),
        fn(`atomic${op}_system`, `原子${op}操作（系统作用域）`),
    ]),
    // ── Fast Math (device only) ──────────────────────────────────────
    fn('__sinf', '快速正弦（设备端）'),
    fn('__cosf', '快速余弦（设备端）'),
    fn('__sincosf', '快速正弦+余弦（设备端）'),
    fn('__logf', '快速自然对数（设备端）'),
    fn('__log2f', '快速以2为底对数（设备端）'),
    fn('__expf', '快速指数（设备端）'),
    fn('__powf', '快速幂运算（设备端）'),
    fn('__fdividef', '快速浮点除法（设备端）'),
    fn('__fmul_rn', '快速乘法+舍入（设备端）'),
    fn('__fadd_rn', '快速加法+舍入（设备端）'),
    // ── Standard Math ────────────────────────────────────────────────
    fn('sinf'), fn('cosf'), fn('sincosf'), fn('logf'), fn('log2f'),
    fn('expf'), fn('exp10f'), fn('powf'), fn('sqrtf'),
    fn('fminf'), fn('fmaxf'), fn('fmodf'), fn('fabsf'),
    fn('ceilf'), fn('floorf'),
    // ── Runtime API: Device Management ───────────────────────────────
    fn('hipGetDeviceCount', '获取可用设备数量'),
    fn('hipGetDevice', '获取当前设备'),
    fn('hipSetDevice', '设置当前设备'),
    fn('hipGetDeviceProperties', '获取设备属性'),
    fn('hipDeviceSynchronize', '同步设备'),
    fn('hipDeviceGetAttribute', '获取设备属性值'),
    fn('hipDeviceReset', '重置设备'),
    fn('hipDeviceCanAccessPeer', '检查设备间能否直接访问'),
    fn('hipDeviceEnablePeerAccess', '启用设备间直接访问'),
    // ── Runtime API: Memory Management ───────────────────────────────
    fn('hipMalloc', '设备内存分配'),
    fn('hipFree', '设备内存释放'),
    fn('hipHostMalloc', '页锁定主机内存分配'),
    fn('hipHostFree', '页锁定主机内存释放'),
    snippet('hipMemcpy', new vscode.SnippetString('hipMemcpy(${1:dst}, ${2:src}, ${3:sizeBytes}, ${4:hipMemcpyKind})'), '内存拷贝'),
    fn('hipMemcpyAsync', '异步内存拷贝'),
    fn('hipMemcpyPeer', '设备间内存拷贝'),
    fn('hipMemset', '内存设置'),
    fn('hipMemGetInfo', '获取内存信息'),
    fn('hipMallocManaged', '统一内存分配'),
    fn('hipMemAdvise', '统一内存使用建议'),
    fn('hipMemPrefetchAsync', '统一内存预取'),
    fn('hipHostRegister', '注册主机内存'),
    fn('hipHostUnregister', '取消注册主机内存'),
    fn('hipMemcpyToSymbol', '拷贝到符号地址'),
    fn('hipMemcpyFromSymbol', '从符号地址拷贝'),
    fn('hipGetSymbolAddress', '获取符号地址'),
    fn('hipGetSymbolSize', '获取符号大小'),
    // ── Runtime API: Stream ──────────────────────────────────────────
    fn('hipStreamCreate', '创建流'),
    fn('hipStreamCreateWithPriority', '创建带优先级的流'),
    fn('hipStreamDestroy', '销毁流'),
    fn('hipStreamSynchronize', '同步流'),
    fn('hipStreamWaitEvent', '流等待事件'),
    fn('hipStreamQuery', '查询流状态'),
    fn('hipExtStreamCreateWithCUMask', '指定 CU 掩码创建流'),
    // ── Runtime API: Event ───────────────────────────────────────────
    fn('hipEventCreate', '创建事件'),
    fn('hipEventDestroy', '销毁事件'),
    fn('hipEventRecord', '记录事件'),
    fn('hipEventSynchronize', '同步事件'),
    fn('hipEventElapsedTime', '计算事件间隔时间'),
    fn('hipEventQuery', '查询事件状态'),
    // ── Runtime API: Graph ───────────────────────────────────────────
    fn('hipGraphCreate', '创建图'),
    fn('hipGraphDestroy', '销毁图'),
    fn('hipGraphAddKernelNode', '图添加核函数节点'),
    fn('hipGraphAddNode', '图添加节点'),
    fn('hipGraphInstantiate', '实例化图'),
    fn('hipGraphInstantiateWithParams', '带参数实例化图'),
    fn('hipGraphLaunch', '启动图执行'),
    fn('hipGraphExecDestroy', '销毁图执行实例'),
    // ── Runtime API: Error Handling ──────────────────────────────────
    fn('hipGetErrorName', '获取错误名称'),
    fn('hipGetErrorString', '获取错误描述字符串'),
    fn('hipGetLastError', '获取最近一次错误'),
    fn('hipPeekAtLastError', '查看最近一次错误（不清除）'),
    // ── DCU / DTK 专属 API (du*) ─────────────────────────────────────
    fn('duDeviceGetHwQueueNum', '查询硬件队列数'),
    fn('duStreamGetHwQueue', '查询 Stream 绑定的硬件队列'),
    fn('duExtStreamCreateWithCUMask', '指定 CU 掩码创建 Stream（DCU 专属）'),
    fn('duDeviceFlushCache', '刷新 DCU 缓存'),
    fn('duKernelGetAql', 'AQL 包管理'),
    fn('duKernelAqlLaunch', '批量 Kernel 启动'),
    fn('duGraphGetNodeByLabel', '按标签查找图节点'),
];
// ─── Activation ───────────────────────────────────────────────────────
function activate(context) {
    const provider = vscode.languages.registerCompletionItemProvider({ language: 'hip' }, {
        provideCompletionItems(document, position, _token, _context) {
            // 获取光标处的单词范围
            const wordRange = document.getWordRangeAtPosition(position);
            if (!wordRange || wordRange.start.isEqual(wordRange.end)) {
                // 不在任何单词上（行首、空格后等），展示全部
                return hipCompletions;
            }
            const word = document.getText(wordRange);
            if (word.length === 0) {
                return hipCompletions;
            }
            // 按前缀过滤匹配的 HIP 关键字
            const filtered = hipCompletions.filter(item => {
                const label = typeof item.label === 'string'
                    ? item.label
                    : item.label.label;
                return label.startsWith(word);
            });
            // 始终返回（空数组也返回），VSCode 会合并词法补全结果
            return filtered;
        }
    });
    context.subscriptions.push(provider);
}
function deactivate() { }
//# sourceMappingURL=extension.js.map