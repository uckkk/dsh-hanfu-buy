import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "汉服选购避坑";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "hanfu_buy",
    description: "汉服选购避坑：按参数返回汉服穿搭方案。",
    parameters: {"budget":{"type":"number","description":"预算（元），默认500"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => {
  const budget = Number(a.budget) || 500;
  const plan = budget < 300 ? { pick: "宋制入门款（飞机袖+旋裙）", warn: "注意版型：袖根围、胸省是否合理", tip: "200-300元可买日常款全套" } : budget < 800 ? { pick: "明制（立领袄+马面裙）", warn: "马面裙看腰围放量是否够", tip: "500-800元可买做工尚可的明制" } : budget < 1500 ? { pick: "唐制齐胸襦裙（好面料）", warn: "看绣花密度、面料垂坠感", tip: "1000+可买绣花精致款" } : { pick: "定制款/高端复原款", warn: "定制需量体，工期1-3个月", tip: "复原款注意形制考据" };
  return { output: { budget, recommend: plan.pick, warning: plan.warn, tip: plan.tip, note: "选购避坑：看「平铺细节图」辨版型；支持7天无理由；山正之分——支持原创商家。" } };
})(args),
  }));
}

export { apply, inject, name };
