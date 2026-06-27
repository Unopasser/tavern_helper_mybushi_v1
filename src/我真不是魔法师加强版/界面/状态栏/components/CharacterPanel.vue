<template>
  <div class="char-layout">
    <!-- 身份 -->
    <div class="section-head">身份</div>
    <div class="identity-grid">
      <div class="tile"><span class="label">境界</span><span class="value">{{ store.data.数据面板.身份.战力境界 }}</span></div>
      <div class="tile"><span class="label">社会身份</span><span class="value">{{ store.data.数据面板.身份.社会身份 }}</span></div>
      <div class="tile"><span class="label">年龄</span><span class="value">{{ store.data.数据面板.身份.年龄 }}</span></div>
      <div class="tile"><span class="label">身高/体重</span><span class="value">{{ store.data.数据面板.身份.身高 }}cm / {{ store.data.数据面板.身份.体重 }}kg</span></div>
      <div class="tile wide"><span class="label">外貌</span><span class="value">{{ store.data.数据面板.身份.外貌 || '—' }}</span></div>
    </div>

    <!-- 数值 -->
    <div class="section-head">数值</div>
    <div class="bars">
      <BarStat label="HP" :value="store.data.数据面板.数值.生命值" :max="100" color="danger" />
      <BarStat label="MP" :value="store.data.数据面板.数值.魔力值" :max="100" color="info" />
      <BarStat label="SP" :value="store.data.数据面板.数值.体力值" :max="100" color="primary" />
    </div>
    <div class="flat-row">
      <div class="tile"><span class="label">战力值</span><span class="value">{{ store.data.数据面板.数值.战力值 }}</span></div>
      <div class="tile"><span class="label">💰 金钱</span><span class="value">{{ store.data.数据面板.数值.金钱 }}</span></div>
    </div>

    <!-- 关系 -->
    <div class="section-head">关系</div>
    <div class="bars">
      <BarStat label="好感" :value="store.data.数据面板.关系.好感值" :max="100" color="primary" />
      <BarStat label="误解" :value="store.data.数据面板.关系.误解值" :max="100" color="warning" />
      <BarStat label="情欲" :value="store.data.数据面板.关系.情欲值" :max="100" color="danger" />
    </div>

    <!-- 状态 / 能力 -->
    <div class="section-head">当前状态</div>
    <div class="status-row">
      <span class="status-tag">{{ store.data.数据面板.状态.当前状态 || '正常' }}</span>
    </div>
    <div class="flat-row" v-if="store.data.数据面板.状态.基本属性">
      <div class="tile wide"><span class="label">基本属性</span><span class="value">{{ store.data.数据面板.状态.基本属性 }}</span></div>
    </div>
    <div class="flat-row">
      <div class="tile"><span class="label">光环系统</span><span class="value">{{ store.data.数据面板.能力.光环系统 || '—' }}</span></div>
      <div class="tile"><span class="label">独立魔法</span><span class="value">{{ store.data.数据面板.能力.独立魔法 || '—' }}</span></div>
    </div>
  </div>
</template>

<script setup lang="ts">
import BarStat from './BarStat.vue';
import { useDataStore } from '../store';

const store = useDataStore();
</script>

<style lang="scss" scoped>
.char-layout {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.section-head {
  font-size: 0.92rem;
  border-bottom: 3px solid var(--c-celadon);
  display: inline-block;
  margin-bottom: 4px;
  font-weight: bold;
  align-self: flex-start;
}

.bars {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.tile {
  border: 1.5px solid var(--c-granite);
  padding: 6px 8px;
  background: #fff;
  box-shadow: 2px 2px 0 var(--c-ash-grey);
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.tile.wide { grid-column: 1 / -1; }

.tile .label {
  color: var(--c-grey-olive);
  font-size: 0.7rem;
  letter-spacing: 1px;
}

.tile .value { font-weight: bold; }

.identity-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 6px;
}

.flat-row {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 6px;
}

.flat-row .tile.wide,
.identity-grid .tile.wide { grid-column: 1 / -1; }

.status-row {
  margin-bottom: 4px;
}

.status-tag {
  display: inline-block;
  background: var(--c-granite);
  color: var(--c-celadon);
  padding: 2px 8px;
  font-size: 0.78rem;
  font-weight: bold;
}

@media (max-width: 600px) {
  .identity-grid,
  .flat-row {
    grid-template-columns: 1fr;
  }
}
</style>