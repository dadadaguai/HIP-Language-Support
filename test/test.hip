#include <hip/hip_runtime.h>

__global__ void vector_add(float *a, float *b, float *c){
    int i = blockIdx.x * blockDim.x + threadIdx.x;
    c[i] = a[i] + b[i];
}

int main(){
    float *a, *b, *c;
    float *d_a, *d_b, *d_c;
    int n = 1024;
    int size = n * sizeof(float);
    
    a = (float *)malloc(size);
    b = (float *)malloc(size);
    c = (float *)malloc(size);
    hipLaunchKernelGGL(vector_add, dimGrid, dimBlock, sharedMem, stream, args...)
    hipMalloc((void **)&d_a, size);
    hipMalloc((void **)&d_b, size);
    hipMalloc((void **)&d_c, size);

    hipMemcpy(d_a, a, size, hipMemcpyHostToDevice);
    hipMemcpy(d_b, b, size, hipMemcpyHostToDevice);

    vector_add<<<n/256, 256>>>(d_a, d_b, d_c);

    hipMemcpy(c, d_c, size, hipMemcpyDeviceToHost);

    free(a);
    free(b);
    free(c);
    hipFree(d_a);
    hipFree(d_b);
    hipFree(d_c);

    return 0;
}
