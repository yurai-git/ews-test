export const useFsk = (ewsType: string, region: string, day: number, month: number, hour: number, minute: number, year: number) => {
  const duration = 0.015625
  const freq0 = 640
  const freq1 = 1024

  const leadingSilenceBits = (): (-1 | 0 | 1)[] => {
    return [
      -1, -1, -1, -1, -1, -1, -1, -1, -1, -1,
      -1, -1, -1, -1, -1, -1, -1, -1, -1, -1,
      -1, -1, -1, -1, -1, -1, -1, -1, -1, -1,

      -1, -1, -1, -1, -1, -1, -1, -1, -1, -1,
      -1, -1, -1, -1, -1, -1, -1, -1, -1, -1,
      -1, -1, -1, -1, -1, -1, -1, -1, -1, -1,

      -1, -1, -1, -1,
    ]
  }
  const prefixBits = (): (-1 | 0 | 1)[] => {
    return ewsType === 'termination' ? [0, 0, 1, 1] : [1, 1, 0, 0]
  }
  const fixedBits = (): (-1 | 0 | 1)[] => {
    return ewsType === 'type2' ? [1, 1, 1, 1, 0, 0, 0, 1, 1, 0, 0, 1, 0, 0, 1, 0] : [0, 0, 0, 0, 1, 1, 1, 0, 0, 1, 1, 0, 1, 1, 0, 1]
  }
  const regionPrefixBits = (): (-1 | 0 | 1)[] => {
    return ewsType === 'termination' ? [0, 1] : [1, 0]
  }
  const regionBits = (): (-1 | 0 | 1)[] => {
    switch (region) {
      case 'greater-kanto': return [0, 1, 0, 1, 1, 0, 1, 0, 0, 1, 0, 1]
      case 'greater-chukyo': return [0, 1, 1, 1, 0, 0, 1, 0, 1, 0, 1, 0]
      case 'greater-kinki': return [1, 0, 0, 0, 1, 1, 0, 1, 0, 1, 0, 1]
      case 'tottori-shimane': return [0, 1, 1, 0, 1, 0, 0, 1, 1, 0, 0, 1]
      case 'okayama-kagawa': return [0, 1, 0, 1, 0, 1, 0, 1, 0, 0, 1, 1]
      case 'hokkaido': return [0, 0, 0, 1, 0, 1, 1, 0, 1, 0, 1, 1]
      case 'aomori': return [0, 1, 0, 0, 0, 1, 1, 0, 0, 1, 1, 1]
      case 'iwate': return [0, 1, 0, 1, 1, 1, 0, 1, 0, 1, 0, 0]
      case 'miyagi': return [0, 1, 1, 1, 0, 1, 0, 1, 1, 0, 0, 0]
      case 'akita': return [1, 0, 1, 0, 1, 1, 0, 0, 0, 1, 1, 0]
      case 'yamagata': return [1, 1, 1, 0, 0, 1, 0, 0, 1, 1, 0, 0]
      case 'fukushima': return [0, 0, 0, 1, 1, 0, 1, 0, 1, 1, 1, 0]
      case 'ibaraki': return [1, 1, 0, 0, 0, 1, 1, 0, 1, 0, 0, 1]
      case 'tochigi': return [1, 1, 1, 0, 0, 0, 1, 1, 1, 0, 0, 0]
      case 'gunma': return [1, 0, 0, 1, 1, 0, 0, 0, 1, 0, 1, 1]
      case 'saitama': return [0, 1, 1, 0, 0, 1, 0, 0, 1, 0, 1, 1]
      case 'chiba': return [0, 0, 0, 1, 1, 1, 0, 0, 0, 1, 1, 1]
      case 'tokyo': return [1, 0, 1, 0, 1, 0, 1, 0, 1, 1, 0, 0]
      case 'kanagawa': return [0, 1, 0, 1, 0, 1, 1, 0, 1, 1, 0, 0]
      case 'niigata': return [0, 1, 0, 0, 1, 1, 0, 0, 1, 1, 1, 0]
      case 'toyama': return [0, 1, 0, 1, 0, 0, 1, 1, 1, 0, 0, 1]
      case 'ishikawa': return [0, 1, 1, 0, 1, 0, 1, 0, 0, 1, 1, 0]
      case 'fukui': return [1, 0, 0, 1, 0, 0, 1, 0, 1, 1, 0, 1]
      case 'yamanashi': return [1, 1, 0, 1, 0, 1, 0, 0, 1, 0, 1, 0]
      case 'nagano': return [1, 0, 0, 1, 1, 1, 0, 1, 0, 0, 1, 0]
      case 'gifu': return [1, 0, 1, 0, 0, 1, 1, 0, 0, 1, 0, 1]
      case 'shizuoka': return [1, 0, 1, 0, 0, 1, 0, 1, 1, 0, 1, 0]
      case 'aichi': return [1, 0, 0, 1, 0, 1, 1, 0, 0, 1, 1, 0]
      case 'mie': return [0, 0, 1, 0, 1, 1, 0, 1, 1, 1, 0, 0]
      case 'shiga': return [1, 1, 0, 0, 1, 1, 1, 0, 0, 1, 0, 0]
      case 'kyoto': return [0, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1, 0]
      case 'osaka': return [1, 1, 0, 0, 1, 0, 1, 1, 0, 0, 1, 0]
      case 'hyogo': return [0, 1, 1, 0, 0, 1, 1, 1, 0, 1, 0, 0]
      case 'nara': return [1, 0, 1, 0, 1, 0, 0, 1, 0, 0, 1, 1]
      case 'wakayama': return [0, 0, 1, 1, 1, 0, 0, 1, 0, 1, 1, 0]
      case 'tottori': return [1, 1, 0, 1, 0, 0, 1, 0, 0, 0, 1, 1]
      case 'shimane': return [0, 0, 1, 1, 0, 0, 0, 1, 1, 0, 1, 1]
      case 'okayama': return [0, 0, 1, 0, 1, 0, 1, 1, 0, 1, 0, 1]
      case 'hiroshima': return [1, 0, 1, 1, 0, 0, 1, 1, 0, 0, 0, 1]
      case 'yamaguchi': return [1, 0, 1, 1, 1, 0, 0, 1, 1, 0, 0, 0]
      case 'tokushima': return [1, 1, 1, 0, 0, 1, 1, 0, 0, 0, 1, 0]
      case 'kagawa': return [1, 0, 0, 1, 1, 0, 1, 1, 0, 1, 0, 0]
      case 'ehime': return [0, 0, 0, 1, 1, 0, 0, 1, 1, 1, 0, 1]
      case 'kochi': return [0, 0, 1, 0, 1, 1, 1, 0, 0, 0, 1, 1]
      case 'fukuoka': return [0, 1, 1, 0, 0, 0, 1, 0, 1, 1, 0, 1]
      case 'saga': return [1, 0, 0, 1, 0, 1, 0, 1, 1, 0, 0, 1]
      case 'nagasaki': return [1, 0, 1, 0, 0, 0, 1, 0, 1, 0, 1, 1]
      case 'kumamoto': return [1, 0, 0, 0, 1, 0, 1, 0, 0, 1, 1, 1]
      case 'oita': return [1, 1, 0, 0, 1, 0, 0, 0, 1, 1, 0, 1]
      case 'miyazaki': return [1, 1, 0, 1, 0, 0, 0, 1, 1, 1, 0, 0]
      case 'kagoshima': return [1, 1, 0, 1, 0, 1, 0, 0, 0, 1, 0, 1]
      case 'okinawa': return [0, 0, 1, 1, 0, 1, 1, 1, 0, 0, 1, 0]
      default: return [0, 0, 1, 1, 0, 1, 0, 0, 1, 1, 0, 1]
    }
  }
  const regionSuffixBits = (): (-1 | 0 | 1)[] => {
    return ewsType === 'termination' ? [1, 1] : [0, 0]
  }
  const monthAndDayPrefixBits = (): (-1 | 0 | 1)[] => {
    return ewsType === 'termination' ? [1, 0, 0] : [0, 1, 0]
  }
  const dayBitsOdd = (): (-1 | 0 | 1)[] => {
    switch (day) {
      case 2: return [0, 1, 0, 0, 0]
      case 3: return [1, 1, 0, 0, 0]
      case 4: return [0, 0, 1, 0, 0]
      case 5: return [1, 0, 1, 0, 0]
      case 6: return [0, 1, 1, 0, 0]
      case 7: return [1, 1, 1, 0, 0]
      case 8: return [0, 0, 0, 1, 0]
      case 9: return [1, 0, 0, 1, 0]
      case 10: return [0, 1, 0, 1, 0]
      case 11: return [1, 1, 0, 1, 0]
      case 12: return [0, 0, 1, 1, 0]
      case 13: return [1, 0, 1, 1, 0]
      case 14: return [0, 1, 1, 1, 0]
      case 15: return [1, 1, 1, 1, 0]
      case 16: return [0, 0, 0, 0, 1]
      case 17: return [1, 0, 0, 0, 1]
      case 18: return [0, 1, 0, 0, 1]
      case 19: return [1, 1, 0, 0, 1]
      case 20: return [0, 0, 1, 0, 1]
      case 21: return [1, 0, 1, 0, 1]
      case 22: return [0, 1, 1, 0, 1]
      case 23: return [1, 1, 1, 0, 1]
      case 24: return [0, 0, 0, 1, 1]
      case 25: return [1, 0, 0, 1, 1]
      case 26: return [0, 1, 0, 1, 1]
      case 27: return [1, 1, 0, 1, 1]
      case 28: return [0, 0, 1, 1, 1]
      case 29: return [1, 0, 1, 1, 1]
      case 30: return [0, 1, 1, 1, 1]
      case 31: return [1, 1, 1, 1, 1]
      default: return [1, 0, 0, 0, 0]
    }
  }
  const dayBitsEven = (): (-1 | 0 | 1)[] => {
    if (hour === 0 && minute < 10) {
      switch (day) {
        case 2: return [1, 0, 0, 0, 0]
        case 3: return [0, 1, 0, 0, 0]
        case 4: return [1, 1, 0, 0, 0]
        case 5: return [0, 0, 1, 0, 0]
        case 6: return [1, 0, 1, 0, 0]
        case 7: return [0, 1, 1, 0, 0]
        case 8: return [1, 1, 1, 0, 0]
        case 9: return [0, 0, 0, 1, 0]
        case 10: return [1, 0, 0, 1, 0]
        case 11: return [0, 1, 0, 1, 0]
        case 12: return [1, 1, 0, 1, 0]
        case 13: return [0, 0, 1, 1, 0]
        case 14: return [1, 0, 1, 1, 0]
        case 15: return [0, 1, 1, 1, 0]
        case 16: return [1, 1, 1, 1, 0]
        case 17: return [0, 0, 0, 0, 1]
        case 18: return [1, 0, 0, 0, 1]
        case 19: return [0, 1, 0, 0, 1]
        case 20: return [1, 1, 0, 0, 1]
        case 21: return [0, 0, 1, 0, 1]
        case 22: return [1, 0, 1, 0, 1]
        case 23: return [0, 1, 1, 0, 1]
        case 24: return [1, 1, 1, 0, 1]
        case 25: return [0, 0, 0, 1, 1]
        case 26: return [1, 0, 0, 1, 1]
        case 27: return [0, 1, 0, 1, 1]
        case 28: return [1, 1, 0, 1, 1]
        case 29: return [0, 0, 1, 1, 1]
        case 30: return [1, 0, 1, 1, 1]
        case 31: return [0, 1, 1, 1, 1]
        default:
          if (month === 2) {
            return [0, 0, 1, 1, 1]
          } else if (month === 4 || month === 6 || month === 9 || month === 11) {
            return [0, 1, 1, 1, 1]
          } else {
            return [1, 1, 1, 1, 1]
          }
      }
    } else if (hour === 23 && minute >= 50) {
      switch (day) {
        case 2: return [1, 1, 0, 0, 0]
        case 3: return [0, 0, 1, 0, 0]
        case 4: return [1, 0, 1, 0, 0]
        case 5: return [0, 1, 1, 0, 0]
        case 6: return [1, 1, 1, 0, 0]
        case 7: return [0, 0, 0, 1, 0]
        case 8: return [1, 0, 0, 1, 0]
        case 9: return [0, 1, 0, 1, 0]
        case 10: return [1, 1, 0, 1, 0]
        case 11: return [0, 0, 1, 1, 0]
        case 12: return [1, 0, 1, 1, 0]
        case 13: return [0, 1, 1, 1, 0]
        case 14: return [1, 1, 1, 1, 0]
        case 15: return [0, 0, 0, 0, 1]
        case 16: return [1, 0, 0, 0, 1]
        case 17: return [0, 1, 0, 0, 1]
        case 18: return [1, 1, 0, 0, 1]
        case 19: return [0, 0, 1, 0, 1]
        case 20: return [1, 0, 1, 0, 1]
        case 21: return [0, 1, 1, 0, 1]
        case 22: return [1, 1, 1, 0, 1]
        case 23: return [0, 0, 0, 1, 1]
        case 24: return [1, 0, 0, 1, 1]
        case 25: return [0, 1, 0, 1, 1]
        case 26: return [1, 1, 0, 1, 1]
        case 27: return [0, 0, 1, 1, 1]
        case 28:
          if (month === 2) {
            return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0 ? [1, 0, 1, 1, 1] : [1, 0, 0, 0, 0]
          }
          return [1, 0, 1, 1, 1]
        case 29: return month === 2 ? [1, 0, 0, 0, 0] : [0, 1, 1, 1, 1]
        case 30: return month === 4 || month === 6 || month === 9 || month === 11 ? [1, 0, 0, 0, 0] : [1, 1, 1, 1, 1]
        case 31: return [1, 0, 0, 0, 0]
        default: return [0, 1, 0, 0, 0]
      }
    } else {
      switch (day) {
        case 2: return [0, 1, 0, 0, 0]
        case 3: return [1, 1, 0, 0, 0]
        case 4: return [0, 0, 1, 0, 0]
        case 5: return [1, 0, 1, 0, 0]
        case 6: return [0, 1, 1, 0, 0]
        case 7: return [1, 1, 1, 0, 0]
        case 8: return [0, 0, 0, 1, 0]
        case 9: return [1, 0, 0, 1, 0]
        case 10: return [0, 1, 0, 1, 0]
        case 11: return [1, 1, 0, 1, 0]
        case 12: return [0, 0, 1, 1, 0]
        case 13: return [1, 0, 1, 1, 0]
        case 14: return [0, 1, 1, 1, 0]
        case 15: return [1, 1, 1, 1, 0]
        case 16: return [0, 0, 0, 0, 1]
        case 17: return [1, 0, 0, 0, 1]
        case 18: return [0, 1, 0, 0, 1]
        case 19: return [1, 1, 0, 0, 1]
        case 20: return [0, 0, 1, 0, 1]
        case 21: return [1, 0, 1, 0, 1]
        case 22: return [0, 1, 1, 0, 1]
        case 23: return [1, 1, 1, 0, 1]
        case 24: return [0, 0, 0, 1, 1]
        case 25: return [1, 0, 0, 1, 1]
        case 26: return [0, 1, 0, 1, 1]
        case 27: return [1, 1, 0, 1, 1]
        case 28: return [0, 0, 1, 1, 1]
        case 29: return [1, 0, 1, 1, 1]
        case 30: return [0, 1, 1, 1, 1]
        case 31: return [1, 1, 1, 1, 1]
        default: return [1, 0, 0, 0, 0]
      }
    }
  }
  const monthAndDayCenterBitsOdd = (): (-1 | 0 | 1)[] => {
    return [0]
  }
  const monthAndDayCenterBitsEven = (): (-1 | 0 | 1)[] => {
    if (hour === 0 && minute < 10) {
      return [1]
    } else if (hour === 23 && minute >= 50) {
      return [1]
    } else {
      return [0]
    }
  }
  const monthBitsOdd = (): (-1 | 0 | 1)[] => {
    switch (month) {
      case 2: return [0, 1, 0, 0, 1]
      case 3: return [1, 1, 0, 0, 1]
      case 4: return [0, 0, 1, 0, 1]
      case 5: return [1, 0, 1, 0, 1]
      case 6: return [0, 1, 1, 0, 1]
      case 7: return [1, 1, 1, 0, 1]
      case 8: return [0, 0, 0, 1, 1]
      case 9: return [1, 0, 0, 1, 1]
      case 10: return [0, 1, 0, 1, 1]
      case 11: return [1, 1, 0, 1, 1]
      case 12: return [0, 0, 1, 1, 1]
      default: return [1, 0, 0, 0, 1]
    }
  }
  const monthBitsEven = (): (-1 | 0 | 1)[] => {
    if (day === 1) {
      switch (month) {
        case 2: return [1, 0, 0, 0, 1]
        case 3: return [0, 1, 0, 0, 1]
        case 4: return [1, 1, 0, 0, 1]
        case 5: return [0, 0, 1, 0, 1]
        case 6: return [1, 0, 1, 0, 1]
        case 7: return [0, 1, 1, 0, 1]
        case 8: return [1, 1, 1, 0, 1]
        case 9: return [0, 0, 0, 1, 1]
        case 10: return [1, 0, 0, 1, 1]
        case 11: return [0, 1, 0, 1, 1]
        case 12: return [1, 1, 0, 1, 1]
        default: return [0, 0, 1, 1, 1]
      }
    } else if (((day === 28 || day === 29) && month === 2) || (day === 30 && (month === 4 || month === 6 || month === 9 || month === 11)) || (day === 31)) {
      switch (month) {
        case 2: return [1, 1, 0, 0, 1]
        case 3: return [0, 0, 1, 0, 1]
        case 4: return [1, 0, 1, 0, 1]
        case 5: return [0, 1, 1, 0, 1]
        case 6: return [1, 1, 1, 0, 1]
        case 7: return [0, 0, 0, 1, 1]
        case 8: return [1, 0, 0, 1, 1]
        case 9: return [0, 1, 0, 1, 1]
        case 10: return [1, 1, 0, 1, 1]
        case 11: return [0, 0, 1, 1, 1]
        case 12: return [1, 0, 0, 0, 1]
        default: return [0, 1, 0, 0, 1]
      }
    } else {
      switch (month) {
        case 2: return [0, 1, 0, 0, 1]
        case 3: return [1, 1, 0, 0, 1]
        case 4: return [0, 0, 1, 0, 1]
        case 5: return [1, 0, 1, 0, 1]
        case 6: return [0, 1, 1, 0, 1]
        case 7: return [1, 1, 1, 0, 1]
        case 8: return [0, 0, 0, 1, 1]
        case 9: return [1, 0, 0, 1, 1]
        case 10: return [0, 1, 0, 1, 1]
        case 11: return [1, 1, 0, 1, 1]
        case 12: return [0, 0, 1, 1, 1]
        default: return [1, 0, 0, 0, 1]
      }
    }
  }
  const monthAndDaySuffixBits = (): (-1 | 0 | 1)[] => {
    return ewsType === 'termination' ? [1, 1] : [0, 0]
  }
  const yearAndHourPrefixBits = (): (-1 | 0 | 1)[] => {
    return ewsType === 'termination' ? [1, 0, 1] : [0, 1, 1]
  }
  const hourBitsOdd = (): (-1 | 0 | 1)[] => {
    switch (hour) {
      case 1: return [1, 0, 0, 1, 1]
      case 2: return [0, 1, 0, 1, 1]
      case 3: return [1, 1, 0, 1, 1]
      case 4: return [0, 0, 1, 1, 1]
      case 5: return [1, 0, 1, 1, 1]
      case 6: return [0, 1, 1, 1, 1]
      case 7: return [1, 1, 1, 1, 1]
      case 8: return [0, 0, 0, 0, 1]
      case 9: return [1, 0, 0, 0, 1]
      case 10: return [0, 1, 0, 0, 1]
      case 11: return [1, 1, 0, 0, 1]
      case 12: return [0, 0, 1, 0, 1]
      case 13: return [1, 0, 1, 0, 1]
      case 14: return [0, 1, 1, 0, 1]
      case 15: return [1, 1, 1, 0, 1]
      case 16: return [0, 0, 0, 1, 0]
      case 17: return [1, 0, 0, 1, 0]
      case 18: return [0, 1, 0, 1, 0]
      case 19: return [1, 1, 0, 1, 0]
      case 20: return [0, 0, 1, 1, 0]
      case 21: return [1, 0, 1, 1, 0]
      case 22: return [0, 1, 1, 1, 0]
      case 23: return [1, 1, 1, 1, 0]
      default: return [0, 0, 0, 1, 1]
    }
  }
  const hourBitsEven = (): (-1 | 0 | 1)[] => {
    if (minute < 10) {
      switch (hour) {
        case 1: return [0, 0, 0, 1, 1]
        case 2: return [1, 0, 0, 1, 1]
        case 3: return [0, 1, 0, 1, 1]
        case 4: return [1, 1, 0, 1, 1]
        case 5: return [0, 0, 1, 1, 1]
        case 6: return [1, 0, 1, 1, 1]
        case 7: return [0, 1, 1, 1, 1]
        case 8: return [1, 1, 1, 1, 1]
        case 9: return [0, 0, 0, 0, 1]
        case 10: return [1, 0, 0, 0, 1]
        case 11: return [0, 1, 0, 0, 1]
        case 12: return [1, 1, 0, 0, 1]
        case 13: return [0, 0, 1, 0, 1]
        case 14: return [1, 0, 1, 0, 1]
        case 15: return [0, 1, 1, 0, 1]
        case 16: return [1, 1, 1, 0, 1]
        case 17: return [0, 0, 0, 1, 0]
        case 18: return [1, 0, 0, 1, 0]
        case 19: return [0, 1, 0, 1, 0]
        case 20: return [1, 1, 0, 1, 0]
        case 21: return [0, 0, 1, 1, 0]
        case 22: return [1, 0, 1, 1, 0]
        case 23: return [0, 1, 1, 1, 0]
        default: return [1, 1, 1, 1, 0]
      }
    } else if (minute >= 50) {
      switch (hour) {
        case 1: return [0, 1, 0, 1, 1]
        case 2: return [1, 1, 0, 1, 1]
        case 3: return [0, 0, 1, 1, 1]
        case 4: return [1, 0, 1, 1, 1]
        case 5: return [0, 1, 1, 1, 1]
        case 6: return [1, 1, 1, 1, 1]
        case 7: return [0, 0, 0, 0, 1]
        case 8: return [1, 0, 0, 0, 1]
        case 9: return [0, 1, 0, 0, 1]
        case 10: return [1, 1, 0, 0, 1]
        case 11: return [0, 0, 1, 0, 1]
        case 12: return [1, 0, 1, 0, 1]
        case 13: return [0, 1, 1, 0, 1]
        case 14: return [1, 1, 1, 0, 1]
        case 15: return [0, 0, 0, 1, 0]
        case 16: return [1, 0, 0, 1, 0]
        case 17: return [0, 1, 0, 1, 0]
        case 18: return [1, 1, 0, 1, 0]
        case 19: return [0, 0, 1, 1, 0]
        case 20: return [1, 0, 1, 1, 0]
        case 21: return [0, 1, 1, 1, 0]
        case 22: return [1, 1, 1, 1, 0]
        case 23: return [0, 0, 0, 1, 1]
        default: return [1, 0, 0, 1, 1]
      }
    } else {
      switch (hour) {
        case 1: return [1, 0, 0, 1, 1]
        case 2: return [0, 1, 0, 1, 1]
        case 3: return [1, 1, 0, 1, 1]
        case 4: return [0, 0, 1, 1, 1]
        case 5: return [1, 0, 1, 1, 1]
        case 6: return [0, 1, 1, 1, 1]
        case 7: return [1, 1, 1, 1, 1]
        case 8: return [0, 0, 0, 0, 1]
        case 9: return [1, 0, 0, 0, 1]
        case 10: return [0, 1, 0, 0, 1]
        case 11: return [1, 1, 0, 0, 1]
        case 12: return [0, 0, 1, 0, 1]
        case 13: return [1, 0, 1, 0, 1]
        case 14: return [0, 1, 1, 0, 1]
        case 15: return [1, 1, 1, 0, 1]
        case 16: return [0, 0, 0, 1, 0]
        case 17: return [1, 0, 0, 1, 0]
        case 18: return [0, 1, 0, 1, 0]
        case 19: return [1, 1, 0, 1, 0]
        case 20: return [0, 0, 1, 1, 0]
        case 21: return [1, 0, 1, 1, 0]
        case 22: return [0, 1, 1, 1, 0]
        case 23: return [1, 1, 1, 1, 0]
        default: return [0, 0, 0, 1, 1]
      }
    }
  }
  const yearAndHourCenterBitsOdd = (): (-1 | 0 | 1)[] => {
    return [0]
  }
  const yearAndHourCenterBitsEven = (): (-1 | 0 | 1)[] => {
    if (minute < 10) {
      return [1]
    } else if (minute >= 50) {
      return [1]
    } else {
      return [0]
    }
  }
  const yearBitsOdd = (): (-1 | 0 | 1)[] => {
    switch (year % 10) {
      case 6: return [0, 1, 1, 0, 1]
      case 7: return [1, 1, 1, 0, 1]
      case 8: return [0, 0, 0, 1, 1]
      case 9: return [1, 0, 0, 1, 1]
      case 0: return [0, 1, 0, 1, 1]
      case 1: return [1, 0, 0, 0, 1]
      case 2: return [0, 1, 0, 0, 1]
      case 3: return [1, 1, 0, 0, 1]
      case 4: return [0, 0, 1, 0, 1]
      default: return [1, 0, 1, 0, 1]
    }
  }
  const yearBitsEven = (): (-1 | 0 | 1)[] => {
    if (month === 1 && day === 1 && hour === 0 && minute < 10) {
      switch (year % 10) {
        case 6: return [1, 0, 1, 0, 1]
        case 7: return [0, 1, 1, 0, 1]
        case 8: return [1, 1, 1, 0, 1]
        case 9: return [0, 0, 0, 1, 1]
        case 0: return [1, 0, 0, 1, 1]
        case 1: return [0, 1, 0, 1, 1]
        case 2: return [1, 0, 0, 0, 1]
        case 3: return [0, 1, 0, 0, 1]
        case 4: return [1, 1, 0, 0, 1]
        default: return [0, 0, 1, 0, 1]
      }
    } else if (month === 12 && day === 31 && hour === 23 && minute >= 50) {
      switch (year % 10) {
        case 6: return [1, 1, 1, 0, 1]
        case 7: return [0, 0, 0, 1, 1]
        case 8: return [1, 0, 0, 1, 1]
        case 9: return [0, 1, 0, 1, 1]
        case 0: return [1, 0, 0, 0, 1]
        case 1: return [0, 1, 0, 0, 1]
        case 2: return [1, 1, 0, 0, 1]
        case 3: return [0, 0, 1, 0, 1]
        case 4: return [1, 0, 1, 0, 1]
        default: return [0, 1, 1, 0, 1]
      }
    } else {
      switch (year % 10) {
        case 6: return [0, 1, 1, 0, 1]
        case 7: return [1, 1, 1, 0, 1]
        case 8: return [0, 0, 0, 1, 1]
        case 9: return [1, 0, 0, 1, 1]
        case 0: return [0, 1, 0, 1, 1]
        case 1: return [1, 0, 0, 0, 1]
        case 2: return [0, 1, 0, 0, 1]
        case 3: return [1, 1, 0, 0, 1]
        case 4: return [0, 0, 1, 0, 1]
        default: return [1, 0, 1, 0, 1]
      }
    }
  }
  const yearAndHourSuffixBits = (): (-1 | 0 | 1)[] => {
    return ewsType === 'termination' ? [1, 1] : [0, 0]
  }
  const trailingSilenceBits = (): (-1 | 0 | 1)[] => {
    return [
      -1, -1, -1, -1, -1, -1, -1, -1, -1, -1,
      -1, -1, -1, -1, -1, -1, -1, -1, -1, -1,
      -1, -1, -1, -1, -1, -1, -1, -1, -1, -1,

      -1, -1, -1, -1, -1, -1, -1, -1, -1, -1,
      -1, -1, -1, -1, -1, -1, -1, -1, -1, -1,
      -1, -1, -1, -1, -1, -1, -1, -1, -1, -1,

      -1, -1, -1, -1, -1, -1, -1, -1, -1, -1,
      -1, -1, -1, -1, -1, -1, -1, -1, -1, -1,
      -1, -1, -1, -1, -1, -1, -1, -1, -1, -1,

      -1, -1,
    ]
  }

  const fullBits = (): (-1 | 0 | 1)[] => {
    if (ewsType === 'termination') {
      const blockOfBitsOdd = [
        ...prefixBits(),
        ...fixedBits(),
        ...regionPrefixBits(),
        ...regionBits(),
        ...regionSuffixBits(),
        ...fixedBits(),
        ...monthAndDayPrefixBits(),
        ...dayBitsOdd(),
        ...monthAndDayCenterBitsOdd(),
        ...monthBitsOdd(),
        ...monthAndDaySuffixBits(),
        ...fixedBits(),
        ...yearAndHourPrefixBits(),
        ...hourBitsOdd(),
        ...yearAndHourCenterBitsOdd(),
        ...yearBitsOdd(),
        ...yearAndHourSuffixBits(),
        ...trailingSilenceBits(),
      ]
      const blockOfBitsEven = [
        ...prefixBits(),
        ...fixedBits(),
        ...regionPrefixBits(),
        ...regionBits(),
        ...regionSuffixBits(),
        ...fixedBits(),
        ...monthAndDayPrefixBits(),
        ...dayBitsEven(),
        ...monthAndDayCenterBitsEven(),
        ...monthBitsEven(),
        ...monthAndDaySuffixBits(),
        ...fixedBits(),
        ...yearAndHourPrefixBits(),
        ...hourBitsEven(),
        ...yearAndHourCenterBitsEven(),
        ...yearBitsEven(),
        ...yearAndHourSuffixBits(),
        ...trailingSilenceBits(),
      ]
      return [...leadingSilenceBits(), ...blockOfBitsOdd, ...blockOfBitsEven, ...blockOfBitsOdd, ...blockOfBitsEven]
    } else {
      const blockOfBitsOdd = [
        ...fixedBits(),
        ...regionPrefixBits(),
        ...regionBits(),
        ...regionSuffixBits(),
        ...fixedBits(),
        ...monthAndDayPrefixBits(),
        ...dayBitsOdd(),
        ...monthAndDayCenterBitsOdd(),
        ...monthBitsOdd(),
        ...monthAndDaySuffixBits(),
        ...fixedBits(),
        ...yearAndHourPrefixBits(),
        ...hourBitsOdd(),
        ...yearAndHourCenterBitsOdd(),
        ...yearBitsOdd(),
        ...yearAndHourSuffixBits(),
      ]
      const blockOfBitsEven = [
        ...fixedBits(),
        ...regionPrefixBits(),
        ...regionBits(),
        ...regionSuffixBits(),
        ...fixedBits(),
        ...monthAndDayPrefixBits(),
        ...dayBitsEven(),
        ...monthAndDayCenterBitsEven(),
        ...monthBitsEven(),
        ...monthAndDaySuffixBits(),
        ...fixedBits(),
        ...yearAndHourPrefixBits(),
        ...hourBitsEven(),
        ...yearAndHourCenterBitsEven(),
        ...yearBitsEven(),
        ...yearAndHourSuffixBits(),
      ]
      return [...leadingSilenceBits(), ...prefixBits(), ...blockOfBitsOdd, ...blockOfBitsEven, ...blockOfBitsOdd, ...blockOfBitsEven, ...blockOfBitsOdd, ...blockOfBitsEven, ...blockOfBitsOdd, ...blockOfBitsEven, ...blockOfBitsOdd, ...blockOfBitsEven]
    }
  }

  const audioCtx = new AudioContext()

  const playTone = (freq: number, startTime: number, duration: number) => {
    const oscillator = audioCtx.createOscillator()
    const gainNode = audioCtx.createGain()

    oscillator.frequency.value = freq
    gainNode.gain.value = 1

    oscillator.connect(gainNode).connect(audioCtx.destination)

    oscillator.start(startTime)
    oscillator.stop(startTime + duration)
  }
  const playBits = (bits: (-1 | 0 | 1)[]) => {
    return new Promise((resolve) => {
      if (audioCtx.state === 'suspended') {
        audioCtx.resume()
      }

      let t = audioCtx.currentTime

      for (let i = 0; i < bits.length; i++) {
        const bit = bits[i]
        if (bit === 0) {
          playTone(freq0, t, duration)
        } else if (bit === 1) {
          playTone(freq1, t, duration)
        }
        t += duration
      }

      setTimeout(resolve, bits.length * duration * 1000 + 50)
    })
  }

  const play = async () => {
    await playBits(fullBits())
  }

  return { play }
}
