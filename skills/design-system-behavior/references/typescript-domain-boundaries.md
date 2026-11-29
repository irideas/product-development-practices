# TypeScript 的边界解析与领域约束

只在项目已采用 TypeScript，而本次选择取决于外部输入、可表示的状态或后续更新时取用。先读实际协议、消费者和有效版本；这页不替项目选择语言、校验库、编译选项或兼容策略。

## 分开三种保证

- **入口解析。** 把外来值当 `unknown`。先查真实协议和版本，再查必需字段、类型、单位、取值范围及相依关系。`in` 会查到继承属性；只接受自有字段时，须另核自有性。手写 `x is T` 的真假两边都须符合声称的范围：只检正数却声称 `x is number`，会让假分支错误排除负数。只查标签可分辨已解析的内部联合，不能替外来对象核它还须携带的值。`as` 和非空断言都不会执行检查。已有权威的运行时 schema 就真实调用它，并从同义来源派生传输类型；形状过了仍可欠领域关系。`satisfies` 只核编写时表达式，生成类型也不会验证现场输入。
- **静态表示。** 互斥且已支持的内部结果，可用判别联合表达各支必需数据，用 `never` 暴露漏处理；外部开放类别或新版本仍在入口按有效契约拒绝或适配；契约若未规定，留待有权者决定，不当作成功或已知失败。只有同格式值易错换而有实际后果时，才区分语义类型；品牌不证明值来自对的对象，也不证明存在、权限或生效。空值是合法结果时保普通列表或可空返回；只有操作必取元素且不能接受空值才加强非空。首项有值不证明任意索引有值；现行配置启用 `noUncheckedIndexedAccess` 时按可能缺值处理，不能用断言压过。
- **持续有效。** 检查实际构造、别名、更新和从存储重建的所有入口。`readonly` 不是运行时冻结；同一列表的原持有者仍可移除最后一项。浅复制隔开原列表的增删，但未必隔开元素及其子对象的写入。固定 PSTACK 的可变 `NonEmpty<T>` 可直接移除唯一一项；“开始＋普通 `number` 时长”仍可含负数、非数或越界终点。可让领域值只持有独立的不可变数据，或只暴露能保持约束的更新。重读持久值或失去保护时再过实际边界。有限取值可用字面量联合；普通 `number` 不证明安全范围，动态跨成员约束和外部当前效力也不由静态签名成立，要靠可执行约束及实际观察。形状足用且所有允许操作都有定义时，不另加品牌、类型层或重复检查。

## 小段：配置时间窗从解析到持有

若采用的配置约定要求 `startMs`、`durationMs` 是非负安全整数毫秒，允许零时长，终点也须是安全整数，可在已解析 JSON 的入口这样做。示例使用 TypeScript 4.9 的未知属性收窄和支持 `Object.hasOwn` 的运行时；对已经选定的兼容版本才调用，失败由调用方按实际协议处理。

~~~ts
type WindowValue = Readonly<{ startMs: number; endMs: number }>;

function readWindow(input: unknown): WindowValue | undefined {
  if (input === null || typeof input !== "object" ||
      !("startMs" in input) || !("durationMs" in input) ||
      !Object.hasOwn(input, "startMs") || !Object.hasOwn(input, "durationMs")) {
    return undefined;
  }

  const { startMs, durationMs } = input;
  if (typeof startMs !== "number" || typeof durationMs !== "number" ||
      !Number.isSafeInteger(startMs) || startMs < 0 ||
      !Number.isSafeInteger(durationMs) || durationMs < 0) {
    return undefined;
  }

  const endMs = startMs + durationMs;
  return Number.isSafeInteger(endMs) ? Object.freeze({ startMs, endMs }) : undefined;
}
~~~

- 静态推查：同一 `startMs`，时长 `0` 合法；只换成 `-1` 或字符串 `"0"` 就拒绝。起点和时长分别合法，也可能令和超出安全范围。这里核解码所得数值；若协议要求保原数字精度或更窄的有效时间范围，要在对应解析与领域入口另核。
- 成功路径只保存两个数，没有原输入引用；改原输入不会改所得窗口。冻结在这里保护的是新对象的两个原始值字段，不是任意嵌套对象。此签名不阻止其他代码从头拼一个同形但无效的结构；若整个领域须依赖这项保证，要收住所有认可的构造和变更入口。类型检查、真实入口的解析结果与实际消费者所见分别取证；此段是静态对照，未编译或执行。

一手对照：[PSTACK 类型纪律](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/principle-type-system-discipline/SKILL.md#L9-L15)、[TypeScript 原例与边界](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/typescript-best-practices/references/patterns.md)。Microsoft TypeScript 手册的[只读与别名](https://github.com/microsoft/TypeScript-Website/blob/bfee36f956e2f15cc48b5a10516dfd857a1607ba/packages/documentation/copy/en/handbook-v2/Object%20Types.md#L179-L249)、[收窄及穷尽](https://github.com/microsoft/TypeScript-Website/blob/bfee36f956e2f15cc48b5a10516dfd857a1607ba/packages/documentation/copy/en/handbook-v2/Narrowing.md#L657-L771)、[显式谓词](https://github.com/microsoft/TypeScript-Website/blob/bfee36f956e2f15cc48b5a10516dfd857a1607ba/packages/documentation/copy/en/release-notes/TypeScript%205.5.md#L107-L149)、[`satisfies`](https://github.com/microsoft/TypeScript-Website/blob/bfee36f956e2f15cc48b5a10516dfd857a1607ba/packages/documentation/copy/en/release-notes/TypeScript%204.9.md#L8-L60)和[索引配置](https://github.com/microsoft/TypeScript-Website/blob/bfee36f956e2f15cc48b5a10516dfd857a1607ba/packages/tsconfig-reference/copy/en/options/noUncheckedIndexedAccess.md#L24-L52)解释静态保证。自有字段与安全整数的运行时定义见 ECMAScript 的 [`Object.hasOwn`](https://tc39.es/ecma262/multipage/fundamental-objects.html#sec-object.hasown) 和 [`Number.isSafeInteger`](https://tc39.es/ecma262/multipage/numbers-and-dates.html#sec-number.issafeinteger)。

本文为独立说明及自编小段，不复制 PSTACK 或 Microsoft 的代码或正文，不采用其宿主流程。来源分别为 Lauren Tan 的 [MIT](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/LICENSE)与 [Microsoft TypeScript 文档许可](https://github.com/microsoft/TypeScript-Website/blob/bfee36f956e2f15cc48b5a10516dfd857a1607ba/LICENSE)。
