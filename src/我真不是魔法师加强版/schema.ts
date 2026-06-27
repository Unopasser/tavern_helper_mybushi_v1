export const Schema = z.object({
  数据面板: z.object({
    时间: z.object({
      日期: z.string(),
      时间: z.string(),
      地点: z.string(),
      天气: z.string(),
      倒计时: z.coerce.number().transform(v => _.clamp(v, 0, 365)),
    }),
    身份: z.object({
      战力境界: z.string(),
      社会身份: z.string(),
      年龄: z.coerce.number(),
      身高: z.coerce.number(),
      体重: z.coerce.number(),
      外貌: z.string(),
    }),
    数值: z.object({
      生命值: z.coerce.number().transform(v => _.clamp(v, 0, 100)),
      战力值: z.coerce.number(),
      魔力值: z.coerce.number().transform(v => _.clamp(v, 0, 100)),
      体力值: z.coerce.number().transform(v => _.clamp(v, 0, 100)),
      金钱: z.coerce.number(),
    }),
    关系: z.object({
      好感值: z.coerce.number().transform(v => _.clamp(v, 0, 100)),
      误解值: z.coerce.number().transform(v => _.clamp(v, 0, 100)),
      情欲值: z.coerce.number().transform(v => _.clamp(v, 0, 100)),
    }),
    状态: z.object({
      基本属性: z.string(),
      当前状态: z.string(),
    }),
    能力: z.object({
      光环系统: z.string(),
      独立魔法: z.string(),
    }),
  }),
  包裹空间: z.object({
    装备: z.object({
      武器: z.string(),
      防具: z.string(),
      饰品: z.string(),
    }),
    物品: z.object({
      药品: z.array(z.string()),
      材料: z.array(z.string()),
      书籍: z.array(z.string()),
      杂物: z.array(z.string()),
      任务物品: z.array(z.string()),
    }),
  }),
  命运纺线: z.array(z.object({
    姓名: z.string(),
    性别: z.string(),
    身材数据: z.string(),
    社会身份: z.string(),
    好感度: z.coerce.number().transform(v => _.clamp(v, 0, 100)),
    占有欲: z.coerce.number().transform(v => _.clamp(v, 0, 100)),
    情欲值: z.coerce.number().transform(v => _.clamp(v, 0, 100)),
    位置: z.string(),
    状态: z.string(),
    专属事件标记: z.array(z.string()),
  })),
  世界信息: z.object({
    世界八卦: z.array(z.string()),
    世界事件: z.array(z.string()),
    主线进度: z.string(),
    活跃支线: z.array(z.string()),
    已跳跃: z.boolean(),
    世界线索: z.array(z.string()),
  }),
  遇见敌人: z.object({
    名称: z.string(),
    战力值: z.coerce.number(),
    状态: z.string(),
    数量: z.coerce.number().transform(v => Math.max(0, v)),
  }).prefault({ 名称: '', 战力值: 0, 状态: '', 数量: 0 }),
});
export type Schema = z.output<typeof Schema>;