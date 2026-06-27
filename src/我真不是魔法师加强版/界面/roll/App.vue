<template>
  <div class="card">
    <header class="card-head">
      <span class="tag">ROLE</span>
      <h2>角色设定 · 随机抽卡</h2>
    </header>

    <div class="preamble">
      欢迎来到「我真不是魔法师加强版」。开冒险前请先确定你的起始身份、光环、两项独立魔法与醒来场景 —— 可手动挑选，也可一键随机。
    </div>

    <!-- 社会身份 -->
    <section>
      <SectionHead title="社会身份" hint="选 1 项 (绑定初始物品)" />
      <div class="grid-2">
        <button v-for="opt in identities" :key="opt.value"
          :class="['tile', { active: form.identity === opt.value }]"
          @click="pick('identity', opt.value)">
          <div class="t-title">{{ opt.value }}</div>
          <div class="t-desc">{{ opt.detail }}</div>
        </button>
      </div>
    </section>

    <!-- 光环 -->
    <section>
      <SectionHead title="光环系统" hint="选 1 项 (被动·正面+代价)" />
      <div class="grid-1">
        <button v-for="opt in auras" :key="opt.value"
          :class="['tile', { active: form.aura === opt.value, 'tile-wide': true }]"
          @click="pick('aura', opt.value)">
          <div class="t-title">{{ opt.value }}</div>
          <div class="t-desc">{{ opt.detail }}</div>
        </button>
      </div>
    </section>

    <!-- 独立魔法 -->
    <section>
      <SectionHead title="独立魔法" hint="选 2 项 (不消耗魔力)" />
      <div class="grid-2">
        <button v-for="opt in magics" :key="opt.value"
          :class="['tile', { active: form.magics.includes(opt.value) }]"
          @click="toggleMagic(opt.value)">
          <div class="t-title">{{ opt.value }}</div>
          <div class="t-desc">{{ opt.limit }}</div>
        </button>
      </div>
      <div v-if="form.magics.length !== 2" class="hint-warn">已选 {{ form.magics.length }} / 2</div>
    </section>

    <!-- 起点 -->
    <section>
      <SectionHead title="初始起点" hint="决定开场场景与相遇的魔人" />
      <div class="grid-2">
        <button v-for="opt in starts" :key="opt.value"
          :class="['tile', { active: form.start === opt.value }]"
          @click="pick('start', opt.value)">
          <div class="t-title">{{ opt.value }}</div>
          <div class="t-desc">→ {{ opt.companion }}</div>
        </button>
      </div>
    </section>

    <!-- 数值 -->
    <section>
      <SectionHead title="体格与战力" hint="手动微调或随机" />
      <div class="sliders">
        <SliderField v-model="form.age" label="年龄" :min="18" :max="35" suffix=" 岁" />
        <SliderField v-model="form.height" label="身高" :min="165" :max="205" suffix=" cm" />
        <SliderField v-model="form.weight" label="体重" :min="50" :max="100" suffix=" kg" />
        <SliderField v-model="form.power" label="初始战力" :min="0" :max="100" />
      </div>
    </section>

    <footer class="card-foot">
      <button class="btn-reroll" @click="rerollAll">🎲 全部随机</button>
      <button class="btn-confirm" :disabled="!canConfirm || locking" @click="confirm">
        {{ locking ? '正在生成开场白…' : '✓ 确认开始冒险' }}
      </button>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { computed, reactive, ref } from 'vue';
import SectionHead from './components/SectionHead.vue';
import SliderField from './components/SliderField.vue';

interface Option {
  value: string;
  detail?: string;
  limit?: string;
  companion?: string;
}

const identities: Option[] = [
  { value: '魔法教师', detail: '魔法手册（教铸铜级魔法，自己学不会）' },
  { value: '特级厨师', detail: '美味铁铲（食物变好吃）' },
  { value: '地下打手', detail: '拳击手套（增战力·嘲讽）' },
  { value: '欠债骑士', detail: '欠条（还完可奖励物品）' },
  { value: '海岸商人', detail: '精算账本（记录商机，不直接变现）' },
  { value: '赏金猎人', detail: '陈旧通缉令集（部分已过期）' },
  { value: '落魄男爵', detail: '家族纹章戒（证明身份·或招债主）' },
  { value: '炼金学徒', detail: '爆炸试剂瓶（小范围伤·可能误伤）' },
  { value: '药剂师', detail: '便携药箱（基础药材，分量有限）' },
];

const auras: Option[] = [
  { value: '不可直视者', detail: '面容模糊难被记忆·威慑胆小者·不易被通缉' },
  { value: '施法失控者', detail: '情绪波动或HP<30%自动释放匹配战力魔法' },
  { value: '战场广播源', detail: '跳跃后全图魔人可见你方位一天' },
  { value: '巧辩氪命者', detail: '可强行解释一次误解或不利境地·扣HP' },
  { value: '痛觉放大', detail: '痛觉规避伤害·轻微触碰也剧痛·审讯易崩溃' },
  { value: '魔力泄漏', detail: '微量魔力自然补足·留下痕迹易被追踪' },
  { value: '动物亲和', detail: '普通动物好奇而非恐惧可驯·聚集暴露位置' },
];

const magics: Option[] = [
  { value: '定向传送', limit: '传送至重要魔人身边（可开局后请求神明赠与）' },
  { value: '禁魔领域', limit: '清空范围内所有人当前魔力·不分敌我' },
  { value: '锻造加成', limit: '增加锻造物属性·耗较多金钱' },
  { value: '无害圣光', limit: '持续光源·夜间用易暴露位置' },
  { value: '气味模拟', limit: '模拟或消除气味约一小时·连续使用效果递减' },
  { value: '短距瞬移', limit: '视线内瞬移·每五分钟一次·连续用会眩晕' },
  { value: '伪装化妆', limit: '微调面部约两小时·用后一小时无法用其他魔法' },
];

const starts: Option[] = [
  { value: '魔法学院的独立卧室', companion: '娜塔莉亚' },
  { value: '北境要塞的大门口', companion: '卡珊德拉' },
  { value: '南部港口的暗巷', companion: '罗莎' },
  { value: '东部田野中醒来', companion: '田小花' },
  { value: '部落陷阱中醒来', companion: '霍尔海雅' },
  { value: '皇城教廷礼拜堂掉下来', companion: '塞拉菲娜' },
  { value: '南部火山难民营地', companion: '卓娅' },
];

const form = reactive({
  identity: '魔法教师',
  aura: '不可直视者',
  magics: [] as string[],
  start: '魔法学院的独立卧室',
  age: 22,
  height: 178,
  weight: 70,
  power: 40,
});

const locking = ref(false);

const canConfirm = computed(() => form.magics.length === 2 && !!form.identity && !!form.aura && !!form.start);

function pick(field: 'identity' | 'aura' | 'start', value: string) {
  (form as any)[field] = value;
}

function toggleMagic(value: string) {
  const idx = form.magics.indexOf(value);
  if (idx >= 0) {
    form.magics.splice(idx, 1);
  } else if (form.magics.length < 2) {
    form.magics.push(value);
  } else {
    form.magics.splice(0, 1);
    form.magics.push(value);
  }
}

const randomItem = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];

function rerollAll() {
  form.identity = randomItem(identities).value;
  form.aura = randomItem(auras).value;
  const m = [...magics.map(o => o.value)];
  // shuffle take 2
  for (let i = m.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [m[i], m[j]] = [m[j], m[i]];
  }
  form.magics = m.slice(0, 2);
  form.start = randomItem(starts).value;
  form.age = 18 + Math.floor(Math.random() * 18);
  form.height = 165 + Math.floor(Math.random() * 41);
  form.weight = 50 + Math.floor(Math.random() * 51);
  form.power = Math.floor(Math.random() * 101);
}

async function confirm() {
  if (!canConfirm.value || locking.value) return;
  locking.value = true;
  const magics_str = form.magics.join(' / ');
  try {
    const message_id = getCurrentMessageId();
    // 写入 MVU 变量(当前楼层)
    insertOrAssignVariables(
      {
        stat_data: {
          数据面板: {
            身份: {
              社会身份: form.identity,
              年龄: form.age,
              身高: form.height,
              体重: form.weight,
              外貌: `${form.identity}·${form.age}岁`,
            },
            数值: { 战力值: form.power },
            能力: {
              光环系统: form.aura,
              独立魔法: magics_str,
            },
            时间: { 地点: form.start },
          },
        },
      },
      { type: 'message', message_id },
    );

    // 触发 AI 生成开场白(基于当前预设),user_input 提示 AI 已 roll 完。
    const user_input =
      `我已完成角色设定:\n` +
      `社会身份:${form.identity} / 年龄:${form.age}岁 / 身高${form.height}cm / 体重${form.weight}kg / 初始战力:${form.power}\n` +
      `光环系统:${form.aura}\n` +
      `独立魔法:${magics_str}\n` +
      `醒来场景:${form.start}\n` +
      `请基于这些设定,以叙事方式展开开场白,描述我醒来的情景、最初的感受,以及该场景下可能出现的魔人。`;
    await generate({ user_input });
  } catch (err) {
    console.error('[roll] confirm failed', err);
    alert('角色设定写入或生成失败,请检查酒馆助手控制台。错误:' + (err as Error)?.message);
  } finally {
    locking.value = false;
  }
}
</script>

<style lang="scss" scoped>
.card {
  width: 100%;
  max-width: 720px;
  background: var(--c-mint-cream);
  border: 3px solid var(--c-granite);
  box-shadow: 5px 5px 0 rgba(60, 73, 63, 0.16);
  font-family: var(--font-archive);
  color: var(--c-granite);
  font-size: 13px;
  line-height: 1.5;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
}

.card-head {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 12px;
  background: var(--c-grey-olive);
  color: var(--c-mint-cream);
  border-bottom: 3px solid var(--c-granite);
}

.tag {
  background: var(--c-celadon);
  color: var(--c-granite);
  font-weight: bold;
  letter-spacing: 2px;
  padding: 1px 6px;
  font-size: 0.72rem;
}

.card-head h2 {
  font-size: 1.05rem;
  letter-spacing: 1px;
}

.preamble {
  padding: 10px 12px;
  color: var(--c-grey-olive);
  font-style: italic;
  border-bottom: 1.5px dashed var(--c-grey-olive);
}

section {
  padding: 10px 12px;
}

.grid-1 {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.grid-2 {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 6px;
}

.tile {
  border: 1.5px solid var(--c-granite);
  background: #fff;
  text-align: left;
  padding: 6px 8px;
  cursor: pointer;
  box-shadow: 2px 2px 0 var(--c-ash-grey);
  transition: transform 0.15s;
  font-family: inherit;
  color: inherit;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.tile:hover {
  transform: translate(-1px, -1px);
  box-shadow: 3px 3px 0 var(--c-grey-olive);
}

.tile.active {
  background: var(--c-celadon);
  border-color: var(--c-granite);
  box-shadow: 3px 3px 0 var(--c-granite);
}

.tile.tile-wide {
  width: 100%;
}

.t-title {
  font-weight: bold;
  font-size: 0.85rem;
}

.t-desc {
  font-size: 0.74rem;
  color: var(--c-grey-olive);
  line-height: 1.35;
}

.tile.active .t-desc {
  color: var(--c-granite);
}

.hint-warn {
  margin-top: 4px;
  color: var(--c-warning);
  font-size: 0.78rem;
  font-style: italic;
}

.card-foot {
  display: flex;
  gap: 8px;
  padding: 10px 12px;
  border-top: 3px solid var(--c-granite);
  background: var(--c-mint-cream);
}

.btn-reroll {
  background: var(--c-mint-cream);
  border: 2px solid var(--c-granite);
  padding: 8px 14px;
  font-family: inherit;
  font-weight: bold;
  cursor: pointer;
  box-shadow: 3px 3px 0 var(--c-granite);
  letter-spacing: 1px;
}

.btn-reroll:active {
  transform: translate(2px, 2px);
  box-shadow: 1px 1px 0 var(--c-granite);
}

.btn-confirm {
  flex: 1;
  background: var(--c-granite);
  color: var(--c-celadon);
  border: 2px solid var(--c-granite);
  padding: 8px 14px;
  font-family: inherit;
  font-weight: bold;
  cursor: pointer;
  letter-spacing: 2px;
  transition: opacity 0.2s;
}

.btn-confirm:active:not(:disabled) {
  background: var(--c-celadon);
  color: var(--c-granite);
}

.btn-confirm:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

@media (max-width: 600px) {
  .grid-2 {
    grid-template-columns: 1fr;
  }
}
</style>