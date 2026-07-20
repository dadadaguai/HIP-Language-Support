import * as vscode from 'vscode';

// ─── Completion Item Factory ───────────────────────────────────────────

function kw(label: string, detail?: string): vscode.CompletionItem {
    const item = new vscode.CompletionItem(label, vscode.CompletionItemKind.Keyword);
    item.detail = detail;
    return item;
}

function fn(label: string, detail?: string): vscode.CompletionItem {
    const item = new vscode.CompletionItem(label, vscode.CompletionItemKind.Function);
    item.detail = detail;
    return item;
}

function ty(label: string, detail?: string): vscode.CompletionItem {
    const item = new vscode.CompletionItem(label, vscode.CompletionItemKind.Struct);
    item.detail = detail;
    return item;
}

function cnst(label: string, detail?: string): vscode.CompletionItem {
    const item = new vscode.CompletionItem(label, vscode.CompletionItemKind.Constant);
    item.detail = detail;
    return item;
}

function snippet(label: string, insertText: vscode.SnippetString, detail?: string): vscode.CompletionItem {
    const item = new vscode.CompletionItem(label, vscode.CompletionItemKind.Snippet);
    item.insertText = insertText;
    item.detail = detail ?? 'Snippet';
    return item;
}

// ─── Keyword Data ──────────────────────────────────────────────────────

const hipCompletions: vscode.CompletionItem[] = [
    // ── Modifiers (keyword.control.hip) ──────────────────────────────
    kw('__global__',       '设备端执行，主机端调用的核函数修饰符'),
    kw('__device__',       '设备端执行，仅设备端调用的函数修饰符'),
    kw('__host__',         '主机端执行，仅主机端调用的函数修饰符'),
    kw('__noinline__',     '提示编译器不内联'),
    kw('__forceinline__',  '强制内联'),
    kw('__shared__',       '共享内存变量（块内共享）'),
    kw('__constant__',     '常量内存变量（只读，主机端设置）'),
    kw('__managed__',      '统一内存变量（主机/设备均可访问）'),
    kw('__restrict__',     '指针无别名提示'),

    // ── Kernel Launch ────────────────────────────────────────────────
    snippet('hipLaunchKernelGGL',
        new vscode.SnippetString('hipLaunchKernelGGL(${1:kernel}, ${2:dimGrid}, ${3:dimBlock}, ${4:sharedMem}, ${5:stream}, ${6:args...})'),
        'HIP 核函数启动宏'),
    snippet('__launch_bounds__',
        new vscode.SnippetString('__launch_bounds__(${1:MAX_THREADS_PER_BLOCK}, ${2:MIN_WARPS_PER_EXECUTION_UNIT})'),
        '核函数启动边界限定'),
    fn('hipLaunchKernel',             'HIP 核函数启动'),
    fn('hipLaunchKernelExC',          'HIP 核函数启动（ExC）'),
    fn('hipLaunchAttributeCooperative','协作式启动属性'),

    // ── Built-in Variables (constant.language.hip) ───────────────────
    cnst('threadIdx',   '线程在块内的三维索引'),
    cnst('blockIdx',    '块在网格中的三维索引'),
    cnst('blockDim',    '每个块的线程维度'),
    cnst('gridDim',     '网格的块维度'),
    cnst('warpSize',    'Warp/Wavefront 大小（DCU = 64）'),
    // HIP 宏式写法
    cnst('hipThreadIdx_x'), cnst('hipThreadIdx_y'), cnst('hipThreadIdx_z'),
    cnst('hipBlockIdx_x'),  cnst('hipBlockIdx_y'),  cnst('hipBlockIdx_z'),
    cnst('hipBlockDim_x'),  cnst('hipBlockDim_y'),  cnst('hipBlockDim_z'),
    cnst('hipGridDim_x'),   cnst('hipGridDim_y'),   cnst('hipGridDim_z'),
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

    // ── C++ Standard Types ──────────────────────────────────────────
    ty('int',           '基本整数类型'),
    ty('float',         '单精度浮点类型'),
    ty('double',        '双精度浮点类型'),
    ty('char',          '字符类型'),
    ty('bool',          '布尔类型'),
    ty('void',          '空类型'),
    ty('long',          '长整数类型'),
    ty('short',         '短整数类型'),
    ty('unsigned int',  '无符号整数'),
    ty('unsigned long', '无符号长整数'),
    ty('unsigned char', '无符号字符'),
    ty('unsigned short','无符号短整数'),
    ty('long long',     '长长整数类型'),
    ty('unsigned long long','无符号长长整数'),
    ty('long double',   '长双精度浮点'),
    ty('size_t',        '无符号尺寸类型'),
    ty('ssize_t',       '有符号尺寸类型'),
    ty('ptrdiff_t',     '指针差值类型'),
    ty('intptr_t',      '指针宽度整数'),
    ty('uintptr_t',     '无符号指针宽度整数'),
    ty('int8_t',        '8位有符号整数'),
    ty('int16_t',       '16位有符号整数'),
    ty('int32_t',       '32位有符号整数'),
    ty('int64_t',       '64位有符号整数'),
    ty('uint8_t',       '8位无符号整数'),
    ty('uint16_t',      '16位无符号整数'),
    ty('uint32_t',      '32位无符号整数'),
    ty('uint64_t',      '64位无符号整数'),
    ty('wchar_t',       '宽字符类型'),
    ty('char16_t',      '16位 Unicode 字符'),
    ty('char32_t',      '32位 Unicode 字符'),

    // ── C++ Keywords ─────────────────────────────────────────────────
    kw('auto',          '自动类型推导'),
    kw('const',         '常量限定'),
    kw('static',        '静态存储/链接'),
    kw('extern',        '外部链接声明'),
    kw('volatile',      '易变限定（禁止优化）'),
    kw('mutable',       '可变限定（const对象中可修改）'),
    kw('inline',        '内联函数建议'),
    kw('virtual',       '虚函数'),
    kw('override',      '覆盖虚函数'),
    kw('final',         '禁止继承/覆盖'),
    kw('explicit',      '禁止隐式转换'),
    kw('friend',        '友元声明'),
    kw('typedef',       '类型别名'),
    kw('using',         'using 声明/别名'),
    kw('namespace',     '命名空间'),
    kw('class',         '类'),
    kw('struct',        '结构体'),
    kw('enum',          '枚举'),
    kw('union',         '联合体'),
    kw('public',        '公有访问'),
    kw('private',       '私有访问'),
    kw('protected',     '保护访问'),
    kw('if',            '条件分支'),
    kw('else',          '条件分支（否则）'),
    kw('for',           '循环'),
    kw('while',         '当型循环'),
    kw('do',            ' do-while 循环'),
    kw('switch',        '多路分支'),
    kw('case',          '分支标签'),
    kw('default',       '默认分支'),
    kw('break',         '跳出循环/switch'),
    kw('continue',      '继续下一次循环'),
    kw('return',        '返回值'),
    kw('goto',          '跳转'),
    kw('try',           '异常捕获块'),
    kw('catch',         '异常处理块'),
    kw('throw',         '抛出异常'),
    kw('new',           '动态分配'),
    kw('delete',        '动态释放'),
    kw('sizeof',        '取类型/对象大小'),
    kw('typename',      '模板中的类型名'),
    kw('template',      '模板'),
    kw('constexpr',     '编译期常量/函数'),
    kw('consteval',     '立即求值函数'),
    kw('constinit',     '编译期初始化'),
    kw('noexcept',      '不抛异常声明'),
    kw('static_cast',   '静态类型转换'),
    kw('dynamic_cast',  '动态类型转换'),
    kw('const_cast',    '去 const 转换'),
    kw('reinterpret_cast','底层重新解释转换'),
    kw('nullptr',       '空指针'),
    kw('true',          '布尔真'),
    kw('false',         '布尔假'),
    kw('this',          '当前对象指针'),
    kw('operator',      '运算符重载'),
    kw('static_assert', '编译期断言'),
    kw('alignof',       '对齐要求'),
    kw('decltype',      '类型推导'),
    kw('if constexpr',  '编译期条件分支'),
    kw('concept',       'C++20 概念'),
    kw('requires',      'C++20 约束'),
    kw('co_await',      '协程挂起'),
    kw('co_return',     '协程返回'),
    kw('co_yield',      '协程产出'),

    // ── C++ Standard Library ─────────────────────────────────────────
    // I/O
    cnst('std::cin',    '标准输入流'),
    cnst('std::cout',   '标准输出流'),
    cnst('std::cerr',   '标准错误流（无缓冲）'),
    cnst('std::clog',   '标准错误流（有缓冲）'),
    cnst('std::endl',   '换行并刷新'),
    fn('std::getline',  '读取一行'),
    // String
    ty('std::string',   '字符串类'),
    fn('std::to_string','数值转字符串'),
    fn('std::stoi',     '字符串转 int'),
    fn('std::stol',     '字符串转 long'),
    fn('std::stod',     '字符串转 double'),
    fn('std::stof',     '字符串转 float'),
    // Containers
    ty('std::vector',   '动态数组'),
    ty('std::array',    '固定大小数组'),
    ty('std::list',     '双向链表'),
    ty('std::map',      '有序关联容器'),
    ty('std::unordered_map','哈希关联容器'),
    ty('std::set',      '有序集合'),
    ty('std::unordered_set','哈希集合'),
    ty('std::pair',     '键值对'),
    ty('std::tuple',    '元组'),
    ty('std::queue',    '队列'),
    ty('std::stack',    '栈'),
    ty('std::deque',    '双端队列'),
    // Algorithms
    fn('std::sort',     '排序'),
    fn('std::find',     '查找'),
    fn('std::max',      '取最大值'),
    fn('std::min',      '取最小值'),
    fn('std::swap',     '交换两个值'),
    fn('std::fill',     '填充'),
    fn('std::copy',     '拷贝'),
    fn('std::reverse',  '反转'),
    fn('std::unique',   '去重'),
    fn('std::count',    '计数'),
    fn('std::accumulate','累加'),
    fn('std::transform','变换'),
    fn('std::for_each', '遍历'),
    fn('std::lower_bound','下界查找'),
    fn('std::upper_bound','上界查找'),
    fn('std::binary_search','二分查找'),
    // Smart pointers
    ty('std::unique_ptr','独占智能指针'),
    ty('std::shared_ptr','共享智能指针'),
    ty('std::weak_ptr', '弱引用智能指针'),
    fn('std::make_unique','创建 unique_ptr'),
    fn('std::make_shared','创建 shared_ptr'),
    // Utility
    fn('std::move',     '转为右值引用'),
    fn('std::forward',  '完美转发'),
    fn('std::abs',      '绝对值'),
    fn('std::sqrt',     '平方根'),
    fn('std::pow',      '幂运算'),
    fn('std::ceil',     '向上取整'),
    fn('std::floor',    '向下取整'),
    fn('std::round',    '四舍五入'),
    fn('std::log',      '自然对数'),
    fn('std::log2',     '以2为底对数'),
    fn('std::exp',      '指数函数'),
    fn('std::sin',      '正弦'),
    fn('std::cos',      '余弦'),
    fn('std::printf',   '格式化输出'),
    fn('std::sprintf',  '格式化到字符串'),
    fn('std::memcpy',   '内存拷贝'),
    fn('std::memset',   '内存设置'),
    fn('std::malloc',   'C风格内存分配'),
    fn('std::free',     'C风格内存释放'),
    // Thread
    ty('std::thread',   '线程'),
    ty('std::mutex',    '互斥锁'),
    ty('std::atomic',   '原子类型'),
    fn('std::this_thread::sleep_for','线程休眠'),
    // Type traits
    ty('std::size_t',   '无符号尺寸类型'),
    ty('std::nullptr_t','空指针类型'),
    // Common macros
    cnst('NULL',        '空指针（C风格）'),
    cnst('INT_MAX',     'int 最大值'),
    cnst('INT_MIN',     'int 最小值'),
    cnst('UINT_MAX',    'unsigned int 最大值'),
    cnst('LONG_MAX',    'long 最大值'),
    cnst('LONG_MIN',    'long 最小值'),
    cnst('FLT_MAX',     'float 最大值'),
    cnst('FLT_MIN',     'float 最小值'),
    cnst('DBL_MAX',     'double 最大值'),
    cnst('DBL_MIN',     'double 最小值'),
    cnst('SIZE_MAX',    'size_t 最大值'),

    // ── Common Snippets ──────────────────────────────────────────────
    snippet('#include',
        new vscode.SnippetString('#include <${1:header}>'),
        '包含头文件'),
    snippet('main',
        new vscode.SnippetString('int main(int argc, char* argv[]) {\n\t${0}\n\treturn 0;\n}'),
        'main 函数'),
    snippet('for',
        new vscode.SnippetString('for (int ${1:i} = 0; ${1:i} < ${2:n}; ${1:i}++) {\n\t${0}\n}'),
        'for 循环'),
    snippet('forr',
        new vscode.SnippetString('for (auto& ${1:item} : ${2:container}) {\n\t${0}\n}'),
        '范围 for 循环'),
    snippet('printf',
        new vscode.SnippetString('printf("${1:%s}\\n", ${2:args});'),
        'printf 输出'),
    snippet('cout',
        new vscode.SnippetString('std::cout << ${1:expr} << std::endl;'),
        'cout 输出'),
    snippet('cin',
        new vscode.SnippetString('std::cin >> ${1:var};'),
        'cin 输入'),

    // ── Device Built-in Functions ────────────────────────────────────
    fn('__syncthreads',         '块内线程同步（栅栏）'),
    fn('__syncthreads_count',   '同步并统计断言为真的线程数'),
    fn('__syncthreads_and',     '同步并逻辑与归约'),
    fn('__syncthreads_or',      '同步并逻辑或归约'),
    fn('__threadfence',         '全局内存栅栏'),
    fn('__threadfence_block',   '块级内存栅栏'),
    fn('__threadfence_system',  '系统级内存栅栏'),
    fn('__all',                 '投票：所有线程断言为真'),
    fn('__any',                 '投票：任意线程断言为真'),
    fn('__ballot',              '投票：返回线程掩码（DCU 返回 64 位）'),

    // ── Warp Shuffle ─────────────────────────────────────────────────
    snippet('__shfl',
        new vscode.SnippetString('__shfl(${1:var}, ${2:lane}, ${3:warpSize})'),
        '洗牌：广播 lane 的值'),
    snippet('__shfl_up',
        new vscode.SnippetString('__shfl_up(${1:var}, ${2:delta}, ${3:warpSize})'),
        '洗牌：向上偏移 delta'),
    snippet('__shfl_down',
        new vscode.SnippetString('__shfl_down(${1:var}, ${2:delta}, ${3:warpSize})'),
        '洗牌：向下偏移 delta'),
    snippet('__shfl_xor',
        new vscode.SnippetString('__shfl_xor(${1:var}, ${2:laneMask}, ${3:warpSize})'),
        '洗牌：按 XOR 掩码交换'),

    // ── Atomic Functions ─────────────────────────────────────────────
    ...['Add','Sub','Exch','Min','Max','Inc','Dec','CAS','And','Or','Xor'].flatMap(op => [
        fn(`atomic${op}`, `原子${op}操作`),
        fn(`atomic${op}_system`, `原子${op}操作（系统作用域）`),
    ]),

    // ── Fast Math (device only) ──────────────────────────────────────
    fn('__sinf',     '快速正弦（设备端）'),
    fn('__cosf',     '快速余弦（设备端）'),
    fn('__sincosf',  '快速正弦+余弦（设备端）'),
    fn('__logf',     '快速自然对数（设备端）'),
    fn('__log2f',    '快速以2为底对数（设备端）'),
    fn('__expf',     '快速指数（设备端）'),
    fn('__powf',     '快速幂运算（设备端）'),
    fn('__fdividef', '快速浮点除法（设备端）'),
    fn('__fmul_rn',  '快速乘法+舍入（设备端）'),
    fn('__fadd_rn',  '快速加法+舍入（设备端）'),

    // ── Standard Math ────────────────────────────────────────────────
    fn('sinf'), fn('cosf'), fn('sincosf'), fn('logf'), fn('log2f'),
    fn('expf'), fn('exp10f'), fn('powf'), fn('sqrtf'),
    fn('fminf'), fn('fmaxf'), fn('fmodf'), fn('fabsf'),
    fn('ceilf'), fn('floorf'),

    // ── Runtime API: Device Management ───────────────────────────────
    fn('hipGetDeviceCount',        '获取可用设备数量'),
    fn('hipGetDevice',             '获取当前设备'),
    fn('hipSetDevice',             '设置当前设备'),
    fn('hipGetDeviceProperties',   '获取设备属性'),
    fn('hipDeviceSynchronize',     '同步设备'),
    fn('hipDeviceGetAttribute',    '获取设备属性值'),
    fn('hipDeviceReset',           '重置设备'),
    fn('hipDeviceCanAccessPeer',   '检查设备间能否直接访问'),
    fn('hipDeviceEnablePeerAccess','启用设备间直接访问'),

    // ── Runtime API: Memory Management ───────────────────────────────
    fn('hipMalloc',           '设备内存分配'),
    fn('hipFree',             '设备内存释放'),
    fn('hipHostMalloc',       '页锁定主机内存分配'),
    fn('hipHostFree',         '页锁定主机内存释放'),
    snippet('hipMemcpy',
        new vscode.SnippetString('hipMemcpy(${1:dst}, ${2:src}, ${3:sizeBytes}, ${4:hipMemcpyKind})'),
        '内存拷贝'),
    fn('hipMemcpyAsync',        '异步内存拷贝'),
    fn('hipMemcpyPeer',         '设备间内存拷贝'),
    fn('hipMemset',             '内存设置'),
    fn('hipMemGetInfo',         '获取内存信息'),
    fn('hipMallocManaged',      '统一内存分配'),
    fn('hipMemAdvise',          '统一内存使用建议'),
    fn('hipMemPrefetchAsync',   '统一内存预取'),
    fn('hipHostRegister',       '注册主机内存'),
    fn('hipHostUnregister',     '取消注册主机内存'),
    fn('hipMemcpyToSymbol',     '拷贝到符号地址'),
    fn('hipMemcpyFromSymbol',   '从符号地址拷贝'),
    fn('hipGetSymbolAddress',   '获取符号地址'),
    fn('hipGetSymbolSize',      '获取符号大小'),

    // ── Runtime API: Stream ──────────────────────────────────────────
    fn('hipStreamCreate',               '创建流'),
    fn('hipStreamCreateWithPriority',   '创建带优先级的流'),
    fn('hipStreamDestroy',              '销毁流'),
    fn('hipStreamSynchronize',          '同步流'),
    fn('hipStreamWaitEvent',            '流等待事件'),
    fn('hipStreamQuery',                '查询流状态'),
    fn('hipExtStreamCreateWithCUMask',  '指定 CU 掩码创建流'),

    // ── Runtime API: Event ───────────────────────────────────────────
    fn('hipEventCreate',        '创建事件'),
    fn('hipEventDestroy',       '销毁事件'),
    fn('hipEventRecord',        '记录事件'),
    fn('hipEventSynchronize',   '同步事件'),
    fn('hipEventElapsedTime',   '计算事件间隔时间'),
    fn('hipEventQuery',         '查询事件状态'),

    // ── Runtime API: Graph ───────────────────────────────────────────
    fn('hipGraphCreate',                '创建图'),
    fn('hipGraphDestroy',               '销毁图'),
    fn('hipGraphAddKernelNode',         '图添加核函数节点'),
    fn('hipGraphAddNode',               '图添加节点'),
    fn('hipGraphInstantiate',           '实例化图'),
    fn('hipGraphInstantiateWithParams', '带参数实例化图'),
    fn('hipGraphLaunch',                '启动图执行'),
    fn('hipGraphExecDestroy',           '销毁图执行实例'),

    // ── Runtime API: Error Handling ──────────────────────────────────
    fn('hipGetErrorName',     '获取错误名称'),
    fn('hipGetErrorString',   '获取错误描述字符串'),
    fn('hipGetLastError',     '获取最近一次错误'),
    fn('hipPeekAtLastError',  '查看最近一次错误（不清除）'),

    // ── DCU / DTK 专属 API (du*) ─────────────────────────────────────
    fn('duDeviceGetHwQueueNum',     '查询硬件队列数'),
    fn('duStreamGetHwQueue',        '查询 Stream 绑定的硬件队列'),
    fn('duExtStreamCreateWithCUMask','指定 CU 掩码创建 Stream（DCU 专属）'),
    fn('duDeviceFlushCache',        '刷新 DCU 缓存'),
    fn('duKernelGetAql',            'AQL 包管理'),
    fn('duKernelAqlLaunch',         '批量 Kernel 启动'),
    fn('duGraphGetNodeByLabel',     '按标签查找图节点'),
];

// ─── Sort Helper ─────────────────────────────────────────────────────

function applySort(item: vscode.CompletionItem): vscode.CompletionItem {
    const label = typeof item.label === 'string'
        ? item.label
        : item.label.label;
    // HIP 专有 API / 关键字排后面（zz 前缀）
    // C++ 标准类型和关键字排前面（za 前缀）
    if (label.startsWith('hip') || label.startsWith('du') ||
        label.startsWith('__') || label.startsWith('atomic') ||
        label.startsWith('make_') ||
        ['threadIdx','blockIdx','blockDim','gridDim','warpSize','dim3','uint3'].includes(label)) {
        item.sortText = 'zz_' + label;
    } else {
        item.sortText = 'za_' + label;
    }
    return item;
}

// ─── Activation ───────────────────────────────────────────────────────

export function activate(context: vscode.ExtensionContext) {
    const provider = vscode.languages.registerCompletionItemProvider(
        { language: 'hip' },
        {
            provideCompletionItems(
                document: vscode.TextDocument,
                position: vscode.Position,
                _token: vscode.CancellationToken,
                _context: vscode.CompletionContext
            ): vscode.CompletionItem[] {
                // 获取光标处的单词范围
                const wordRange = document.getWordRangeAtPosition(position);
                if (!wordRange || wordRange.start.isEqual(wordRange.end)) {
                    // 不在任何单词上（行首、空格后等），展示全部
                    return hipCompletions.map(item => applySort(item));
                }

                const word = document.getText(wordRange);
                if (word.length === 0) {
                    return hipCompletions.map(item => applySort(item));
                }

                // 按前缀过滤匹配的补全项
                const filtered = hipCompletions.filter(item => {
                    const label = typeof item.label === 'string'
                        ? item.label
                        : item.label.label;
                    return label.startsWith(word);
                });

                // 为所有项设置 sortText，使 HIP 专有项排在用户变量之后
                return filtered.map(item => applySort(item));
            }
        }
    );

    context.subscriptions.push(provider);
}

export function deactivate() {}
