<script setup lang="ts">
import { computed } from 'vue'
import CampaignHeading from '@/widgets/agent-activity/campaign/parts/CampaignHeading.vue'
import CampaignRewards from '@/widgets/agent-activity/campaign/parts/CampaignRewards.vue'
import sectionTrim from '@/assets/agent-activity/section-trim.svg'
import envelopeTrim from '@/assets/agent-activity/envelope-heading-trim.svg'
import buttonTrim from '@/assets/agent-activity/button-heading-trim.svg'
import heroBackdrop from '@/assets/agent-activity/hero-backdrop.png'
import heroLettering from '@/assets/agent-activity/hero-lettering.svg'
import heroChest from '@/assets/agent-activity/hero-chest.png'
import heroCoins from '@/assets/agent-activity/hero-envelope-coins.png'
import heroGift from '@/assets/agent-activity/hero-envelope-gift.png'
import heroFront from '@/assets/agent-activity/hero-envelope-front.png'
import heroSparkle from '@/assets/agent-activity/hero-envelope-sparkle.png'
import cornerLeft from '@/assets/agent-activity/corner-left.svg'
import envelopeCorner from '@/assets/agent-activity/envelope-corner-left.svg'
import cornerRight from '@/assets/agent-activity/corner-right.svg'
import ruleDecoration from '@/assets/agent-activity/details-decoration.png'
import facebook from '@/assets/agent-activity/facebook.png'
import telegram from '@/assets/agent-activity/telegram.png'
import whatsapp from '@/assets/agent-activity/whatsapp.png'
import instagram from '@/assets/agent-activity/instagram.png'
import x from '@/assets/agent-activity/x.png'
import kwai from '@/assets/agent-activity/kwai.png'
import tiktok from '@/assets/agent-activity/tiktok.png'
import youtube from '@/assets/agent-activity/youtube.png'
import type { CampaignEmits, CampaignProps } from '@/widgets/agent-activity/campaign/types'

const props = defineProps<CampaignProps & { treatment: 'chest' | 'envelope' | 'button' }>()
const emit = defineEmits<CampaignEmits>()

const socialLinks = [
  { name: 'Facebook', icon: facebook },
  { name: 'Telegram', icon: telegram },
  { name: 'WhatsApp', icon: whatsapp },
  { name: 'Instagram', icon: instagram },
  { name: 'X', icon: x },
  { name: 'Kwai', icon: kwai },
  { name: 'TikTok', icon: tiktok },
  { name: 'YouTube', icon: youtube },
]
const trims = { chest: sectionTrim, envelope: envelopeTrim, button: buttonTrim }
const shareTrim = computed(() => trims[props.treatment])
</script>

<template>
  <article
    class="campaign"
    :class="[treatment, { 'is-preview': preview }]"
    :data-variant="treatment"
  >
    <div v-if="!preview" class="hero" aria-hidden="true">
      <img class="hero-backdrop" :src="heroBackdrop" alt="" />
      <img class="hero-lettering" :src="heroLettering" alt="" />
      <template v-if="treatment === 'envelope'">
        <img class="hero-coins" :src="heroCoins" alt="" />
        <img class="hero-gift" :src="heroGift" alt="" />
        <img class="hero-front" :src="heroFront" alt="" />
        <img class="hero-sparkle" :src="heroSparkle" alt="" />
      </template>
      <span v-else class="hero-chest"><img :src="heroChest" alt="" /></span>
    </div>

    <div class="campaign-body">
      <div class="frame" aria-hidden="true" />
      <template v-if="!preview">
        <section :aria-label="shareTitle">
          <CampaignHeading :title="shareTitle" :trim="shareTrim" :trim-variant="treatment" />
          <div class="socials">
            <button
              v-for="social in socialLinks"
              :key="social.name"
              type="button"
              class="social"
              :aria-label="social.name"
              @click="emit('share', social.name)"
            >
              <img :src="social.icon" alt="" />
            </button>
          </div>
          <div class="share-link">
            <span>{{ linkLabel }}</span>
            <span class="link-value" :title="shareLink">{{ shareLink }}</span>
            <button type="button" class="copy" :aria-label="copyLabel" @click="emit('copy')" />
          </div>
        </section>
        <section class="team">
          <div>
            <h2>{{ teamTitle }}</h2>
            <p>{{ teamSummary }}</p>
          </div>
          <button type="button" class="team-details" @click="emit('team')">
            {{ teamDetailsLabel }} <span aria-hidden="true">›</span>
          </button>
        </section>
      </template>

      <section class="rewards" :aria-label="rewardsTitle">
        <CampaignHeading :title="rewardsTitle" :trim="sectionTrim" trim-variant="chest" />
        <CampaignRewards
          :treatment="treatment"
          :preview="preview"
          :rewards="rewards"
          :valid-invites-label="validInvitesLabel"
          :bonus-label="bonusLabel"
          :status-labels="statusLabels"
          @select="emit('reward', $event)"
        />
      </section>

      <template v-if="!preview">
        <section class="qualification">
          <h2>{{ qualificationTitle }}</h2>
          <dl>
            <div v-for="row in qualifications" :key="row.label" class="qualification-row">
              <dt>{{ row.label }}</dt>
              <dd>{{ row.minimum }}</dd>
            </div>
          </dl>
        </section>
        <section class="rules">
          <div class="rules-heading">
            <img :src="ruleDecoration" alt="" />
            <h2>{{ rulesTitle }}</h2>
            <img :src="ruleDecoration" alt="" />
          </div>
          <p class="currency-note"><span aria-hidden="true">⭐</span> {{ currencyNote }}</p>
          <ol>
            <li v-for="rule in rules" :key="rule">{{ rule }}</li>
          </ol>
        </section>
        <img
          class="corner corner-left"
          :src="treatment === 'envelope' ? envelopeCorner : cornerLeft"
          alt=""
        />
        <img class="corner corner-right" :src="cornerRight" alt="" />
      </template>
    </div>
  </article>
</template>

<style scoped lang="less">
.campaign {
  overflow: hidden;
  padding-bottom: 20px;
  background: var(--ep-color-background-fill-surface-lowered)
    url('@/assets/agent-activity/canvas-fill.svg');
  color: var(--ep-color-text-highlight-white);
  font-size: var(--ep-font-size-s);
  line-height: 1.5;
}

.hero {
  position: relative;
  overflow: hidden;
  height: 292px;

  img,
  span {
    position: absolute;
  }
}

.hero-backdrop {
  top: -118px;
  left: 0;
  width: 391px;
  height: 412.5px;
}

.hero-lettering {
  top: 47.724px;
  left: 103.539px;
  width: 180px;
  height: 29px;
}

.hero-chest {
  top: 130px;
  left: 108px;
  overflow: hidden;
  width: 160px;
  height: 150px;
  transform: scaleX(-1);

  img {
    width: 160px;
    height: 188px;
  }
}

.hero-coins {
  top: 191px;
  left: 39px;
  width: 313px;
  height: 91px;
}

.hero-gift {
  top: 129px;
  left: 86px;
  width: 206px;
  height: 150px;
  object-fit: cover;
  transform: scaleX(-1);
}

.hero-front {
  top: 169px;
  left: 80px;
  width: 215px;
  height: 113px;
}

.hero-sparkle {
  top: 124px;
  left: 237px;
  width: 48px;
  height: 48px;
}

.campaign-body {
  position: relative;
  z-index: 1;
  isolation: isolate;
  margin-top: -17px;
  padding-bottom: 16px;
}

.frame {
  position: absolute;
  z-index: -1;
  inset: 21px 17px 0;
  border: 10px solid transparent;
  border-image: url('@/assets/agent-activity/content-frame.svg') 10 fill stretch;
  pointer-events: none;
}

.socials,
.share-link,
.team {
  width: 330px;
  margin-inline: auto;
}

.socials {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  overflow-x: auto;
  min-height: 56px;
  padding-top: 7px;
  background: url('@/assets/agent-activity/social-tint.svg') center top / 330px 56px no-repeat;
}

.social,
.copy {
  display: grid;
  flex: none;
  place-items: center;
  padding: 0;
  border: 0;
  background: none;
  cursor: pointer;

  &:focus-visible {
    outline: 2px solid var(--ep-color-icon-brand-primary);
    outline-offset: -2px;
  }
}

.social img {
  width: 35px;
  height: 35px;
}

.share-link {
  display: flex;
  align-items: center;
  gap: 5px;
  min-height: 20px;
  padding: 0 7px 0 10px;
  background: url('@/assets/agent-activity/link-tint.svg') center / 330px 20px no-repeat;
}

.link-value {
  flex: 1;
  overflow: hidden;
  min-width: 0;
  color: var(--ep-color-text-highlight);
  text-overflow: ellipsis;
  white-space: nowrap;
}

.copy {
  width: 22px;
  min-height: 20px;

  &::after {
    width: 16px;
    height: 16px;
    background: var(--ep-color-icon-highlight-white);
    mask: url('@/assets/agent-activity/copy.svg') center / contain no-repeat;
    content: '';
  }
}

.team {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  min-height: 54px;
  margin-top: 21px;
  padding: 7px 10px;
  background: url('@/assets/agent-activity/team-tint.svg') center / 330px 54px no-repeat;

  h2 {
    font-size: inherit;
  }

  p {
    color: var(--ep-color-text-warning);
  }
}

.team-details {
  flex: none;
  min-width: 70px;
  min-height: 26px;
  padding: 0 5px;
  border: 0;
  border-radius: var(--ep-border-radius-s);
  background: var(--ep-color-background-fill-active-primary);
  color: var(--ep-color-text-inverse);
  cursor: pointer;

  &:focus-visible {
    outline: 2px solid var(--ep-color-icon-brand-primary);
  }
}

.rewards {
  margin-top: 18px;
  padding-bottom: 1px;
}

.qualification {
  width: 340px;
  margin: 22px auto 0;
  padding: 10px;
  background: url('@/assets/agent-activity/team-tint.svg') center / 340px 100% no-repeat;

  h2 {
    display: flex;
    align-items: center;
    min-height: 40px;
    font-size: var(--ep-font-size-s);
    font-weight: var(--ep-font-weight-bold);
  }
}

.button .qualification {
  margin-top: 22px;
}

.qualification-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  min-height: 40px;
  background: url('@/assets/agent-activity/qualification-line-one.svg') center top / 328.574px 1px
    no-repeat;

  + .qualification-row {
    background-image: url('@/assets/agent-activity/qualification-line-two.svg');
  }

  dt {
    color: var(--ep-color-text-highlight-white-weak);
  }

  dd {
    color: var(--ep-color-text-warning);
    font-weight: var(--ep-font-weight-bold);
    white-space: nowrap;
  }
}

.rules {
  width: 316px;
  margin: 12px auto 0;
  color: var(--ep-color-text-highlight-white-weak);

  ol {
    display: grid;
    gap: 15px;
    margin-top: 14px;
    padding-left: 15px;
  }
}

.rules-heading {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 7px;

  h2 {
    color: var(--ep-color-text-highlight-white);
    font-size: var(--ep-font-size-s);
    font-weight: var(--ep-font-weight-medium);
  }

  img {
    width: 30.556px;
    height: 10.031px;

    &:last-child {
      transform: scaleX(-1);
    }
  }
}

.currency-note {
  margin-top: 15px;
}

.corner {
  position: absolute;
  bottom: -8px;
  width: 34.673px;
  height: 76.447px;
  pointer-events: none;
}

.corner-left {
  left: 10px;
}

.corner-right {
  right: 10px;
  transform: scaleX(-1);
}

.is-preview {
  padding: 0;

  .campaign-body,
  .rewards {
    margin-top: 0;
  }
}
</style>
