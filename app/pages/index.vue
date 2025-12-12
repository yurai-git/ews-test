<template>
  <UPage>
    <UPageBody class="max-w-(--ui-container) mx-auto">
      <UContainer class="flex justify-center">
        <UButton :variant="isPlaying ? 'outline' : 'solid'" icon="i-lucide-play" size="xl" :aria-label="t('button.play')" loading-auto @click="playFsk()" />
      </UContainer> 
      <UContainer class="max-w-fit">
        <UForm class="space-y-8">
          <UFormField :label="t('form.type')" :help="disableType1And2.valueOf() ? t('form.type.help') : ''" class="flex flex-col gap-4">
            <URadioGroup v-model="ewsTypeValue" :items="ewsTypeItems" variant="table" color="neutral" />
          </UFormField>
          <UFormField :label="t('form.region')" :description="t('form.region.description')" class="flex flex-col gap-4">
            <USelectMenu v-model="regionValue" :items="regionItems" value-key="value" class="min-w-48" />
          </UFormField>
          <UFormField :label="t('form.date')" :description="t('form.date.description')" class="flex flex-col gap-4">
            <UInputDate v-model="dateValue">
              <template #trailing>
                <UPopover>
                  <UButton icon="i-lucide-calendar" variant="link" :aria-label="t('form.date.button.select')" class="px-0" size="sm" color="neutral" />
                  <template #content>
                    <UCalendar v-model="dateValue" class="p-2" />
                  </template>
                </UPopover>
              </template>
            </UInputDate>
          </UFormField>
          <UFormField :label="t('form.time')" :description="t('form.time.description')" class="flex flex-col gap-4">
            <UInputTime v-model="timeValue" />
          </UFormField>
        </UForm>
      </UContainer> 
    </UPageBody>
  </UPage>
</template>

<script setup lang="ts">
import type { RadioGroupItem, SelectMenuItem } from '@nuxt/ui'
import { useFsk } from '~/composables/use-fsk'
import { today, getLocalTimeZone, Time, now } from '@internationalized/date'

const { t } = useI18n()

const isPlaying = ref(false)

const playFsk = async () => {
  if (isPlaying.value) return
  isPlaying.value = true
  const { play } = useFsk(
    ewsTypeValue.value,
    regionValue.value,
    dateValue.value.day,
    dateValue.value.month,
    timeValue.value.hour,
    timeValue.value.minute,
    dateValue.value.year,
  )
  await play()
  isPlaying.value = false
}

const disableType1And2 = ref(true)

const ewsTypeItems = ref<RadioGroupItem[]>([
  {
    label: t('form.type.item.type1'),
    description: t('form.type.item.type1.description'),
    value: 'type1',
    disabled: disableType1And2.value,
  },
  {
    label: t('form.type.item.type2'),
    description: t('form.type.item.type2.description'),
    value: 'type2',
    disabled: disableType1And2.value,
  },
  {
    label: t('form.type.item.termination'),
    description: t('form.type.item.termination.description'),
    value: 'termination',
  },
])
const ewsTypeValue = ref('termination')

const regionItems = ref<SelectMenuItem[]>([
  { type: 'label', label: t('form.region.label.nationwide') },
  { label: t('form.region.item.nationwide'), value: 'nationwide' },
  { type: 'label', label: t('form.region.label.wide-areas') },
  { label: t('form.region.item.greater-kanto'), value: 'greater-kanto' },
  { label: t('form.region.item.greater-chukyo'), value: 'greater-chukyo' },
  { label: t('form.region.item.greater-kinki'), value: 'greater-kinki' },
  { label: t('form.region.item.tottori-shimane'), value: 'tottori-shimane' },
  { label: t('form.region.item.okayama-kagawa'), value: 'okayama-kagawa' },
  { type: 'label', label: t('form.region.label.prefectures') },
  { label: t('form.region.item.hokkaido'), value: 'hokkaido' },
  { label: t('form.region.item.aomori'), value: 'aomori' },
  { label: t('form.region.item.iwate'), value: 'iwate' },
  { label: t('form.region.item.miyagi'), value: 'miyagi' },
  { label: t('form.region.item.akita'), value: 'akita' },
  { label: t('form.region.item.yamagata'), value: 'yamagata' },
  { label: t('form.region.item.fukushima'), value: 'fukushima' },
  { label: t('form.region.item.ibaraki'), value: 'ibaraki' },
  { label: t('form.region.item.tochigi'), value: 'tochigi' },
  { label: t('form.region.item.gunma'), value: 'gunma' },
  { label: t('form.region.item.saitama'), value: 'saitama' },
  { label: t('form.region.item.chiba'), value: 'chiba' },
  { label: t('form.region.item.tokyo'), value: 'tokyo' },
  { label: t('form.region.item.kanagawa'), value: 'kanagawa' },
  { label: t('form.region.item.niigata'), value: 'niigata' },
  { label: t('form.region.item.toyama'), value: 'toyama' },
  { label: t('form.region.item.ishikawa'), value: 'ishikawa' },
  { label: t('form.region.item.fukui'), value: 'fukui' },
  { label: t('form.region.item.yamanashi'), value: 'yamanashi' },
  { label: t('form.region.item.nagano'), value: 'nagano' },
  { label: t('form.region.item.gifu'), value: 'gifu' },
  { label: t('form.region.item.shizuoka'), value: 'shizuoka' },
  { label: t('form.region.item.aichi'), value: 'aichi' },
  { label: t('form.region.item.mie'), value: 'mie' },
  { label: t('form.region.item.shiga'), value: 'shiga' },
  { label: t('form.region.item.kyoto'), value: 'kyoto' },
  { label: t('form.region.item.osaka'), value: 'osaka' },
  { label: t('form.region.item.hyogo'), value: 'hyogo' },
  { label: t('form.region.item.nara'), value: 'nara' },
  { label: t('form.region.item.wakayama'), value: 'wakayama' },
  { label: t('form.region.item.tottori'), value: 'tottori' },
  { label: t('form.region.item.shimane'), value: 'shimane' },
  { label: t('form.region.item.okayama'), value: 'okayama' },
  { label: t('form.region.item.hiroshima'), value: 'hiroshima' },
  { label: t('form.region.item.yamaguchi'), value: 'yamaguchi' },
  { label: t('form.region.item.tokushima'), value: 'tokushima' },
  { label: t('form.region.item.kagawa'), value: 'kagawa' },
  { label: t('form.region.item.ehime'), value: 'ehime' },
  { label: t('form.region.item.kochi'), value: 'kochi' },
  { label: t('form.region.item.fukuoka'), value: 'fukuoka' },
  { label: t('form.region.item.saga'), value: 'saga' },
  { label: t('form.region.item.nagasaki'), value: 'nagasaki' },
  { label: t('form.region.item.kumamoto'), value: 'kumamoto' },
  { label: t('form.region.item.oita'), value: 'oita' },
  { label: t('form.region.item.miyazaki'), value: 'miyazaki' },
  { label: t('form.region.item.kagoshima'), value: 'kagoshima' },
  { label: t('form.region.item.okinawa'), value: 'okinawa' },
])
const regionValue = ref('nationwide')

const dateValue = shallowRef(today(getLocalTimeZone()))

const currentTime = now(getLocalTimeZone())
const timeValue = shallowRef(new Time(currentTime.hour, currentTime.minute, currentTime.second))
</script>
