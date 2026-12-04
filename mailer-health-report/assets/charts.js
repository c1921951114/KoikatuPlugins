(function () {
  var style = getComputedStyle(document.documentElement);
  var accent = style.getPropertyValue('--accent').trim();
  var accent2 = style.getPropertyValue('--accent2').trim();
  var ink = style.getPropertyValue('--ink').trim();
  var muted = style.getPropertyValue('--muted').trim();
  var rule = style.getPropertyValue('--rule').trim();
  var bg2 = style.getPropertyValue('--bg2').trim();
  var crit = style.getPropertyValue('--crit').trim();
  var warn = style.getPropertyValue('--warn').trim();
  var ok = style.getPropertyValue('--ok').trim();

  var axisLabel = { color: muted, fontSize: 12 };
  var splitLine = { lineStyle: { color: rule, type: 'dashed' } };
  var tip = { trigger: 'axis', appendToBody: true, axisPointer: { type: 'shadow' } };

  function base(extra) {
    var o = {
      animation: false,
      tooltip: tip,
      grid: { left: 8, right: 24, top: 16, bottom: 8, containLabel: true }
    };
    for (var k in extra) { o[k] = extra[k]; }
    return o;
  }

  // --- 图 1：名单漏斗 ---
  var c1 = echarts.init(document.getElementById('chart-funnel'), null, { renderer: 'svg' });
  c1.setOption(base({
    tooltip: { trigger: 'axis', appendToBody: true, axisPointer: { type: 'shadow' },
      formatter: function (p) { return p[0].name + '<br/><b>' + p[0].value.toLocaleString() + '</b> 个地址'; } },
    xAxis: { type: 'value', axisLabel: axisLabel, splitLine: splitLine, axisLine: { show: false }, axisTick: { show: false } },
    yAxis: { type: 'category', inverse: true, axisLabel: { color: ink, fontSize: 12.5 },
      axisLine: { lineStyle: { color: rule } }, axisTick: { show: false },
      data: ['总行数', '格式有效', '有效（去重+限发+排除后）', '可发（筛查后）', '今日实际会发'] },
    series: [{
      type: 'bar', barWidth: '58%',
      label: { show: true, position: 'right', color: ink, fontSize: 12, fontWeight: 600,
        formatter: function (p) { return p.value.toLocaleString(); } },
      itemStyle: { borderRadius: [0, 4, 4, 0] },
      data: [
        { value: 12603, itemStyle: { color: muted } },
        { value: 12602, itemStyle: { color: muted } },
        { value: 5361, itemStyle: { color: accent2 } },
        { value: 5015, itemStyle: { color: accent } },
        { value: 2756, itemStyle: { color: ok } }
      ]
    }]
  }));

  // --- 图 2：退信数据失真 ---
  var c2 = echarts.init(document.getElementById('chart-bounce'), null, { renderer: 'svg' });
  c2.setOption(base({
    tooltip: { trigger: 'axis', appendToBody: true, axisPointer: { type: 'shadow' },
      formatter: function (p) { return p[0].name + '<br/><b>' + p[0].value.toLocaleString() + '</b>'; } },
    xAxis: { type: 'category', axisLabel: { color: ink, fontSize: 12, interval: 0 }, axisLine: { lineStyle: { color: rule } },
      axisTick: { show: false }, data: ['检测到的退信', '实际保存', '能定位到地址', '去重后地址数'] },
    yAxis: { type: 'value', axisLabel: axisLabel, splitLine: splitLine, axisLine: { show: false }, axisTick: { show: false } },
    series: [{
      type: 'bar', barWidth: '46%',
      label: { show: true, position: 'top', color: ink, fontSize: 12.5, fontWeight: 600,
        formatter: function (p) { return p.value.toLocaleString(); } },
      itemStyle: { borderRadius: [4, 4, 0, 0] },
      data: [
        { value: 2401, itemStyle: { color: crit } },
        { value: 1500, itemStyle: { color: warn } },
        { value: 819, itemStyle: { color: accent2 } },
        { value: 639, itemStyle: { color: accent } }
      ]
    }]
  }));

  // --- 图 3：今日发送构成 ---
  var c3 = echarts.init(document.getElementById('chart-today'), null, { renderer: 'svg' });
  c3.setOption(base({
    tooltip: { trigger: 'item', appendToBody: true,
      formatter: function (p) { return p.name + '<br/><b>' + p.value.toLocaleString() + '</b> 封（' + p.percent + '%）'; } },
    legend: { bottom: 0, textStyle: { color: muted, fontSize: 12 }, itemWidth: 12, itemHeight: 12 },
    series: [{
      type: 'pie', radius: ['42%', '66%'], center: ['50%', '44%'],
      itemStyle: { borderColor: bg2, borderWidth: 2 },
      label: { color: ink, fontSize: 12, formatter: '{b}\n{d}%' },
      labelLine: { lineStyle: { color: rule } },
      data: [
        { value: 1592, name: '首次发送', itemStyle: { color: ok } },
        { value: 1160, name: '第 2/3 次重发', itemStyle: { color: accent } },
        { value: 2250, name: '间隔未到 · 跳过', itemStyle: { color: muted } },
        { value: 9, name: '已发满 3 次 · 永久停', itemStyle: { color: warn } },
        { value: 4, name: '已回复 · 不限间隔', itemStyle: { color: accent2 } }
      ]
    }]
  }));

  // --- 图 4：SMTP 错误码 ---
  var c4 = echarts.init(document.getElementById('chart-smtp'), null, { renderer: 'svg' });
  c4.setOption(base({
    tooltip: { trigger: 'axis', appendToBody: true, axisPointer: { type: 'shadow' },
      formatter: function (p) { return p[0].name + '<br/>出现 <b>' + p[0].value + '</b> 次'; } },
    xAxis: { type: 'category', axisLabel: { color: ink, fontSize: 12.5 }, axisLine: { lineStyle: { color: rule } },
      axisTick: { show: false }, data: ['451 临时限流', '550 明确拒绝', '421 限流'] },
    yAxis: { type: 'value', axisLabel: axisLabel, splitLine: splitLine, axisLine: { show: false }, axisTick: { show: false } },
    series: [{
      type: 'bar', barWidth: '42%',
      label: { show: true, position: 'top', color: ink, fontSize: 12.5, fontWeight: 600 },
      itemStyle: { borderRadius: [4, 4, 0, 0] },
      data: [
        { value: 704, itemStyle: { color: warn } },
        { value: 305, itemStyle: { color: crit } },
        { value: 8, itemStyle: { color: muted } }
      ]
    }]
  }));

  // --- 图 5：域名 Top10 ---
  var c5 = echarts.init(document.getElementById('chart-domain'), null, { renderer: 'svg' });
  var pub = { 'gmail.com': 1, 'yahoo.com': 1, 'rediffmail.com': 1, 'hotmail.com': 1, 'yahoo.co.in': 1 };
  var doms = ['gmail.com', 'yahoo.com', 'rediffmail.com', 'hotmail.com', 'yahoo.co.in',
              'inter.com', 'logwin-logistics.com', 'damcogroup.com', 'bdginternational.com', 'capricornlogistics.com'];
  var vals = [677, 149, 80, 79, 77, 50, 50, 49, 48, 48];
  c5.setOption(base({
    tooltip: { trigger: 'axis', appendToBody: true, axisPointer: { type: 'shadow' },
      formatter: function (p) {
        var extra = pub[p[0].name] ? '<br/><span style="color:' + crit + '">公共邮箱服务商 · 最多只能发 5 个</span>'
                                  : '<br/><span style="color:' + muted + '">公司域名 · 最多发 5 个</span>';
        return p[0].name + '<br/>名单里 <b>' + p[0].value + '</b> 个地址' + extra;
      } },
    legend: { bottom: 0, textStyle: { color: muted, fontSize: 12 }, itemWidth: 12, itemHeight: 12 },
    grid: { left: 8, right: 40, top: 16, bottom: 34, containLabel: true },
    xAxis: { type: 'value', axisLabel: axisLabel, splitLine: splitLine, axisLine: { show: false }, axisTick: { show: false } },
    yAxis: { type: 'category', inverse: true, axisLabel: { color: ink, fontSize: 12 },
      axisLine: { lineStyle: { color: rule } }, axisTick: { show: false }, data: doms },
    series: [
      {
        name: '名单里地址数', type: 'bar', barWidth: '56%',
        label: { show: true, position: 'right', color: ink, fontSize: 11.5 },
        itemStyle: { borderRadius: [0, 4, 4, 0] },
        data: vals.map(function (v, i) {
          return { value: v, itemStyle: { color: pub[doms[i]] ? crit : accent } };
        })
      },
      {
        name: '同域限发上限', type: 'bar', barWidth: '56%', barGap: '-100%',
        itemStyle: { color: ok, borderRadius: [0, 4, 4, 0] },
        data: doms.map(function () { return 5; })
      }
    ]
  }));

  [c1, c2, c3, c4, c5].forEach(function (c) {
    window.addEventListener('resize', function () { c.resize(); });
  });
})();
