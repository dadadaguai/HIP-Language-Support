# HIP / DCU（DTK）编程关键字清单

> 用途：用于 HIP 关键字高亮 + 代码补全提示插件。
> 语言基础：HIP 为类 C++ 语言，C++ 通用关键字（`int` `for` `class` `template` `namespace` 等）可直接复用，本清单**只收录 HIP/DTK 特有关键字**。
> 数据来源：光合开发者社区（developer.sourcefind.cn）、DTK 26.04《HIP C++编程指南》《HIP 最佳实践手册》《DCC 使用手册》、ROCm 官方文档，交叉核对整理。
>
> **DCU 关键差异提醒**：`warpSize`（wavefront）= **64**（CUDA 为 32），补全提示中建议加注释说明。

---

## 1. 修饰符（Qualifiers）

### 1.1 函数类型修饰符
```
__global__      // 设备端执行，主机端调用（核函数，返回值必须 void）
__device__      // 设备端执行，仅设备端调用
__host__        // 主机端执行，仅主机端调用（可与 __device__ 联用）
__noinline__    // 提示编译器不内联
__forceinline__ // 强制内联
__launch_bounds__(MAX_THREADS_PER_BLOCK, MIN_WARPS_PER_EXECUTION_UNIT)
```

### 1.2 存储 / 内存空间修饰符
```
__shared__      // 共享内存（块内共享）
__constant__    // 常量内存（只读，主机端设置）
__device__      // 全局内存变量
__managed__     // 统一内存（主机/设备均可访问）
__restrict__    // 指针无别名提示，利于优化
```

---

## 2. Kernel 启动语法
```
<<< Grid, Block, dynamicShared, stream >>>   // 三尖括号
hipLaunchKernelGGL(kernel, dimGrid, dimBlock, sharedMem, stream, args...)
hipLaunchKernel
hipLaunchKernelExC
hipLaunchAttributeCooperative   // 协作式启动属性
```

---

## 3. 内置变量 / 常量（核函数内）
```
threadIdx   blockIdx   blockDim   gridDim   warpSize
```

HIP 宏式写法（DTK 文档中大量使用，建议一并高亮）：
```
hipThreadIdx_x  hipThreadIdx_y  hipThreadIdx_z
hipBlockIdx_x   hipBlockIdx_y   hipBlockIdx_z
hipBlockDim_x   hipBlockDim_y   hipBlockDim_z
hipGridDim_x    hipGridDim_y    hipGridDim_z
```

---

## 4. 内置数据类型

### 4.1 向量类型
由 `char / short / int / uint / long / longlong / float / double` 派生的 1~4 维向量：
```
char1..4   uchar1..4   short1..4   ushort1..4
int1..4    uint1..4    long1..4    ulong1..4
longlong1..4  float1..4  double1..4
```
构造函数：`make_int2` `make_int4` `make_float4` `make_double3` …（形如 `make_<type>`）

### 4.2 维度与运行时类型
```
dim3   uint3
hipError_t        hipStream_t        hipEvent_t
hipDeviceProp_t   hipMemcpyKind
hipGraph_t        hipGraphNode_t     hipGraphExec_t   hipKernelNodeParams
```

---

## 5. 设备端内置函数

### 5.1 同步 / 栅栏
```
__syncthreads()          __syncthreads_count(pred)
__syncthreads_and(pred)  __syncthreads_or(pred)
__threadfence()          __threadfence_block()     __threadfence_system()
```

### 5.2 集合 / 投票函数
```
__all(predicate)     __any(predicate)     __ballot(predicate)
```

### 5.3 线程束洗牌函数
```
__shfl(var, lane, width=warpSize)
__shfl_up(var, delta, width=warpSize)
__shfl_down(var, delta, width=warpSize)
__shfl_xor(var, laneMask, width=warpSize)
```

### 5.4 原子函数
```
atomicAdd   atomicSub   atomicExch   atomicMin   atomicMax
atomicInc   atomicDec   atomicCAS    atomicAnd   atomicOr   atomicXor
```
以上均有 `_system` 后缀版（系统作用域），如 `atomicAdd_system`。

### 5.5 标准数学函数（主机端 + 设备端）
```
sinf   cosf   sincosf   logf   log2f   expf   exp10f
powf   sqrtf  fminf     fmaxf  fmodf   fabsf  ceil   floor
```
命名规律：操作 int 用函数名本身；long 加 `l` 前缀（如 `lsin`）；double 用无 `f` 版；float 加 `f` 后缀。

### 5.6 快速数学函数（仅设备端，`__` 前缀，精度换速度）
```
__sinf   __cosf   __sincosf   __logf   __log2f   __expf
__powf   __fdividef   __fmul_rn   __fadd_rn
```

---

## 6. Runtime API（`hip` 前缀，共 280+ 个，按模块列高频）

### 6.1 设备管理
```
hipGetDeviceCount   hipGetDevice   hipSetDevice   hipGetDeviceProperties
hipDeviceSynchronize   hipDeviceGetAttribute   hipDeviceReset
hipDeviceCanAccessPeer   hipDeviceEnablePeerAccess
```

### 6.2 内存管理
```
hipMalloc   hipFree   hipHostMalloc   hipHostFree
hipMemcpy   hipMemcpyAsync   hipMemcpyPeer   hipMemset   hipMemGetInfo
hipMallocManaged   hipMemAdvise   hipMemPrefetchAsync
hipHostRegister   hipHostUnregister
hipMemcpyToSymbol   hipMemcpyFromSymbol   hipGetSymbolAddress   hipGetSymbolSize
```

### 6.3 拷贝方向常量
```
hipMemcpyHostToDevice   hipMemcpyDeviceToHost
hipMemcpyDeviceToDevice   hipMemcpyHostToHost   hipMemcpyDefault
```

### 6.4 页锁定内存标志
```
hipHostAllocPortable   hipHostAllocWriteCombined   hipHostAllocMapped
hipHostRegisterDefault   hipHostRegisterPortable   hipHostRegisterMapped
```

### 6.5 流 Stream
```
hipStreamCreate   hipStreamCreateWithPriority   hipStreamDestroy
hipStreamSynchronize   hipStreamWaitEvent   hipStreamQuery
hipExtStreamCreateWithCUMask
```

### 6.6 事件 Event
```
hipEventCreate   hipEventDestroy   hipEventRecord
hipEventSynchronize   hipEventElapsedTime   hipEventQuery
```

### 6.7 图 Graph
```
hipGraphCreate   hipGraphDestroy   hipGraphAddKernelNode   hipGraphAddNode
hipGraphInstantiate   hipGraphInstantiateWithParams
hipGraphLaunch   hipGraphExecDestroy
```

### 6.8 错误处理
```
hipSuccess   hipErrorOutOfMemory
hipGetErrorName   hipGetErrorString   hipGetLastError   hipPeekAtLastError
```

---

## 7. ⭐ DCU / DTK 专属定制化 API（`du` 前缀，国产卡特性核心）
```
duDeviceGetHwQueueNum     // 查询硬件队列数
duStreamGetHwQueue        // 查询 Stream 绑定的硬件队列
duExtStreamCreateWithCUMask  // 指定 CU 掩码创建 Stream
duDeviceFlushCache        // 刷新 DCU 缓存
duKernelGetAql            // AQL 包管理
duKernelAqlLaunch         // 批量 Kernel 启动
duGraphGetNodeByLabel     // 按标签查找图节点
```
> 新增能力方向（DTK 26.04）：单边低延迟通讯库、TensorCore 接口、FP8 精度数学库。完整 `du*` 列表见《DTK 26.04 HIP Runtime API 开发手册》第 28 章。

---

## 8. 编译器 / 宏 / 工具链

### 8.1 头文件
```
hip/hip_runtime.h    hip/hip_runtime_api.h    hip_vector_types.h
```

### 8.2 编译器与参数（hipcc）
```
hipcc
--offload-arch=<arch>   -x hip   -Xarch_device   -Xarch_host
--rocm-path   --hip-link   -ffp-contract   -fgpu-rdc   -fno-gpu-rdc
```

### 8.3 预定义宏 / 属性
```
__HIP_PLATFORM_AMD__   HIP_ARCH_HAS_WARP_VOTE   hasWarpVote   AMD_LOG_LEVEL
```

### 8.4 命令行工具
```
rocm-smi     // DCU 负载查询
hy-smi       // 曙光二代卡负载查询
hipprof      // 性能分析
hiptx-trace  // trace 分析
hipify       // CUDA -> HIP 转码
```

---

## 9. 插件实现建议
1. **高亮分色**：`__xxx__` 修饰符 / `hip*` API / `du*`（DCU 专属）建议分三种颜色，`du*` 单列最能体现国产卡特性。
2. **补全去重**：`hip*` 与 CUDA `cuda*` 命名 1:1 对应；若插件同时支持 CUDA，可做映射表复用。
3. **wavefront 提示**：涉及 `warpSize`、`__shfl*`、`__ballot`（返回 64 位）的补全项，建议注释标明 DCU 为 64-lane。
