// 定义一个泛型类型，用于表示函数的上下文类型
type ThisTypes<T> = T;

// 节流函数，接收函数上下文类型 T、函数类型 F 作为泛型参数
export function throttle<T, F extends (...args: any[]) => any>(
    this: void,
    func: F,
    delay: number
): (this: ThisTypes<T>, ...args: Parameters<F>) => ReturnType<F> | void {
    let timer: NodeJS.Timeout | null = null;
    return function (this: ThisTypes<T>, ...args: Parameters<F>): ReturnType<F> | void {
        if (!timer) {
            const result = func.apply(this, args);
            timer = setTimeout(() => {
                timer = null;
            }, delay);
            return result;
        }
    };
}

