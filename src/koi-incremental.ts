import { Koi, KoiPlugin } from "koi-core";

@Koi.Reg("Incremental")
export class KoiIncremental extends KoiPlugin {
    override name = "Koi.Plugin.Incremental";
    override version = "1.0.0";
    override description = "自增ID生成插件";
    override author = "Koi Team | DoooReyn";

    override onAttach(): void {
        this.container = new Map();
    }
    override onDetach(): void {
        this.container.clear();
    }

    /** 映射表 */
    private container!: Map<string, number>;

    /**
     * 根据指定标识生成 ID
     * @param tag 标识
     * @param startFrom 开始值（可选）
     * @returns
     */
    public create(tag: string, startFrom: number = 0) {
        if (!this.container.has(tag)) {
            this.container.set(tag, Math.max(0, startFrom | 0));
        }
    }

    /**
     * 是否存在指定标识
     * @param tag 标识
     * @returns
     */
    public has(tag: string) {
        return this.container.has(tag);
    }

    /**
     * 获取指定标识的当前ID（数字）
     * @param tag 标识
     * @returns
     */
    public current(tag: string) {
        this.create(tag);
        return this.container.get(tag)!;
    }

    /**
     * 获取指定标识的下一个 ID（数字）
     * @param tag 标识
     * @returns
     */
    public next(tag: string) {
        const next = this.current(tag) + 1;
        this.container.set(tag, next);
        return next;
    }

    /**
     * 获取指定标识的 ID（字符串）
     * @param tag 标识
     * @returns
     */
    public acquire(tag: string) {
        return tag + "-" + this.next(tag);
    }
}
