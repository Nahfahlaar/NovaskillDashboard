import { useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  ReferenceLine,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  ArrowDownRight,
  ArrowUpRight,
  Clock3,
  Users,
  MessageCircle,
  Flame,
  X,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';
import { periods, funnelData, staffing } from './data';
import './style.css';
function App() {
  const [period, setPeriod] = useState(2),
    [funnel, setFunnel] = useState<'warm' | 'hot'>('warm'),
    [count, setCount] = useState(12),
    [reserve, setReserve] = useState(20),
    [hours, setHours] = useState(7),
    [schedule, setSchedule] = useState(5),
    [modal, setModal] = useState(false);
  const current = periods[period],
    staff = staffing(schedule, hours, reserve),
    baseReserve = count - staff.base,
    targetGap = count - staff.required,
    load = Math.round((staff.base / count) * 100),
    staffingRate = Math.min(100, Math.round((count / staff.required) * 100));
  const chart = periods.map((p, i) => ({ ...p, name: p.name, selected: i === period }));
  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <div className="brandmark">N</div>
          <span>
            NovaSkill<small>INSIGHTS</small>
          </span>
        </div>
        <div className="nav-label">РАБОЧЕЕ ПРОСТРАНСТВО</div>
        <a className="nav active">
          <span>▦</span> Обзор продаж
        </a>
        <div className="side-bottom">
          <div className="avatar">AK</div>
          <div>
            Анна Крылова<small>Коммерческий директор</small>
          </div>
          <span className="dots">···</span>
        </div>
      </aside>
      <main>
        <header>
          <div className="crumb">
            Аналитика <span>/</span> Продажи
          </div>
          <div className="head-right">
            <span className="live-dot" /> Данные обновлены сегодня{' '}
            <div className="avatar small">AK</div>
          </div>
        </header>
        <div className="content">
          <section className="intro">
            <div>
              <div className="eyebrow">
                УПРАВЛЕНЧЕСКАЯ АНАЛИТИКА <span>•</span> 2026
              </div>
              <h1>Собственный отдел продаж</h1>
              <p>Аналитика эффективности и модель перехода от аутсорсинга</p>
            </div>
            <button className="outline" onClick={() => setModal(true)}>
              Краткое решение <ArrowRight size={16} />
            </button>
          </section>
          <section className="decision">
            <div className="decision-icon">
              <ShieldCheck size={21} />
            </div>
            <div>
              <b>Предварительное решение</b>
              <p>
                Рекомендуется поэтапный переход на собственную команду из{' '}
                <strong>12 менеджеров</strong>.
              </p>
            </div>
            <span className="decision-tag">К РАССМОТРЕНИЮ</span>
          </section>
          <section className="kpis">
            <article className="kpi">
              <div className="kpi-top">
                <span>ТЁПЛЫЕ КОНТАКТЫ / ДЕНЬ</span>
                <MessageCircle size={17} />
              </div>
              <strong>{current.warm}</strong>
              <div className="trend">
                <ArrowUpRight size={14} /> +{Math.round((current.warm / 92 - 1) * 100)}%{' '}
                <em>к июню</em>
              </div>
            </article>
            <article className="kpi">
              <div className="kpi-top">
                <span>ГОРЯЧИЕ ЗАЯВКИ / ДЕНЬ</span>
                <Flame size={17} />
              </div>
              <strong>{current.hot}</strong>
              <div className="trend">
                <ArrowUpRight size={14} /> +{Math.round((current.hot / 9 - 1) * 100)}%{' '}
                <em>к июню</em>
              </div>
            </article>
            <article className="kpi">
              <div className="kpi-top">
                <span>МЕДИАНА ПЕРВОГО КАСАНИЯ</span>
                <Clock3 size={17} />
              </div>
              <strong>
                8<span className="unit"> ч</span> 40<span className="unit"> мин</span>
              </strong>
              <div className="negative">
                <ArrowDownRight size={14} /> Целевой SLA — до 15 минут
              </div>
            </article>
            <article className="kpi">
              <div className="kpi-top">
                <span>РЕКОМЕНДУЕМЫЙ ШТАТ</span>
                <Users size={17} />
              </div>
              <strong>12</strong>
              <div className="trend">
                менеджеров <em>с резервом 20%</em>
              </div>
            </article>
          </section>
          <div className="section-title">
            <div>
              <div className="eyebrow">01 / ВХОДЯЩИЙ ПОТОК</div>
              <h2>Динамика обращений</h2>
            </div>
            <div className="segmented">
              {periods.map((p, i) => (
                <button className={period === i ? 'selected' : ''} onClick={() => setPeriod(i)}>
                  {p.name}
                </button>
              ))}
            </div>
          </div>
          <section className="grid charts">
            <article className="panel traffic">
              <div className="panel-head">
                <div>
                  <h3>Контакты и горячие заявки</h3>
                  <span>Среднее количество за день</span>
                </div>
                <span className="legend">
                  <i />
                  Тёплые <i className="teal" />
                  Горячие
                </span>
              </div>
              <div className="chart">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chart} margin={{ top: 16, right: 8, left: -24, bottom: 0 }}>
                    <defs>
                      <linearGradient id="warmFill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#183b67" stopOpacity={0.15} />
                        <stop offset="100%" stopColor="#183b67" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid stroke="#edf1f5" vertical={false} />
                    <ReferenceLine
                      x={current.name}
                      stroke="#8da0b2"
                      strokeDasharray="4 4"
                      strokeWidth={1.5}
                      ifOverflow="extendDomain"
                      className="selected-month-marker"
                    />
                    <XAxis
                      dataKey="name"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: '#8390a0', fontSize: 12 }}
                      tickFormatter={(value) => (value === current.name ? `● ${value}` : value)}
                    />
                    <YAxis
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: '#a1aab5', fontSize: 11 }}
                    />
                    <Tooltip />
                    <Area
                      type="monotone"
                      dataKey="warm"
                      name="Тёплые контакты"
                      stroke="#183b67"
                      strokeWidth={2.5}
                      fill="url(#warmFill)"
                      dot={(props) => {
                        const selected = props.index === period;
                        return (
                          <circle
                            cx={props.cx}
                            cy={props.cy}
                            r={selected ? 5 : 2.5}
                            fill={selected ? '#183b67' : '#fff'}
                            stroke="#183b67"
                            strokeWidth={selected ? 2 : 1.5}
                            className={selected ? 'chart-selected-dot' : 'chart-dot'}
                          />
                        );
                      }}
                      activeDot={{ r: 5 }}
                      isAnimationActive
                      animationDuration={400}
                    />
                    <Area
                      type="monotone"
                      dataKey="hot"
                      name="Горячие заявки"
                      stroke="#22a89a"
                      strokeWidth={2.5}
                      fill="none"
                      dot={(props) => {
                        const selected = props.index === period;
                        return (
                          <circle
                            cx={props.cx}
                            cy={props.cy}
                            r={selected ? 4.5 : 2.5}
                            fill={selected ? '#22a89a' : '#fff'}
                            stroke="#22a89a"
                            strokeWidth={selected ? 2 : 1.5}
                            className={selected ? 'chart-selected-dot' : 'chart-dot'}
                          />
                        );
                      }}
                      activeDot={{ r: 4.5 }}
                      isAnimationActive
                      animationDuration={400}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
              <div className="chart-foot">
                <span>Выбранный месяц</span>
                <b>
                  {current.warm} <small>контактов</small>
                  <span className="divider">/</span>
                  {current.hot} <small>заявок в день</small>
                </b>
              </div>
            </article>
            <article className="panel snapshot">
              <div className="panel-head">
                <div>
                  <h3>Пиковые значения</h3>
                  <span>Данные запуска</span>
                </div>
                <span className="period-badge">MAX</span>
              </div>
              <div className="snapshot-row">
                <span>Новые контакты в день</span>
                <b>690</b>
              </div>
              <div className="snapshot-row">
                <span>Горячих заявок за день</span>
                <b>86</b>
              </div>
              <div className="snapshot-row">
                <span>Контакты вечером</span>
                <b className="teal-text">64%</b>
              </div>
              <div className="evening">
                <div className="evening-head">
                  <span>18:30</span>
                  <div>
                    <i />
                  </div>
                  <span>22:30</span>
                </div>
                <p>Пик обращений приходится на вечернее время</p>
              </div>
            </article>
          </section>
          <section className="section-title second">
            <div>
              <div className="eyebrow">02 / КОНВЕРСИЯ</div>
              <h2>Эффективность продаж</h2>
            </div>
            <div className="segmented">
              {(['warm', 'hot'] as const).map((v, i) => (
                <button className={funnel === v ? 'selected' : ''} onClick={() => setFunnel(v)}>
                  {i ? 'Горячие заявки' : 'Тёплые контакты'}
                </button>
              ))}
            </div>
          </section>
          <section className="grid funnel-grid">
            <article className="panel">
              <div className="panel-head">
                <div>
                  <h3>Воронка конверсии</h3>
                  <span>Доля от входящего потока</span>
                </div>
              </div>
              <div className="funnel">
                {funnelData[funnel].map((step, i) => (
                  <div className="funnel-row">
                    <span className="funnel-label">
                      0{i + 1} <span>{step.name}</span>
                    </span>
                    <div className="bar-wrap">
                      <div className={'funnel-bar b' + i} style={{ width: step.value + '%' }} />
                    </div>
                    <b>{step.value}%</b>
                  </div>
                ))}
              </div>
            </article>
            <article className="panel response">
              <div className="panel-head">
                <div>
                  <h3>Скорость ответа</h3>
                  <span>Входящие заявки</span>
                </div>
              </div>
              <div className="response-item">
                <div>
                  <span>Ответ за 15 минут</span>
                  <b className="red">6%</b>
                </div>
                <div className="track">
                  <i style={{ width: '6%' }} />
                </div>
              </div>
              <div className="response-item">
                <div>
                  <span>Ответ за 3 рабочих часа</span>
                  <b>34%</b>
                </div>
                <div className="track">
                  <i style={{ width: '34%' }} />
                </div>
              </div>
              <div className="auto-note">65% сообщений сначала обрабатывает автоматизация</div>
            </article>
          </section>
          <section className="section-title second">
            <div>
              <div className="eyebrow">03 / ПЛАНИРОВАНИЕ РЕСУРСОВ</div>
              <h2>Калькулятор команды</h2>
            </div>
            <span className="assumption">Резерв 20% — расчётное допущение</span>
          </section>
          <section className="panel calculator">
            <div className="controls">
              <div className="control">
                <div>
                  <label>Текущий штат</label>
                  <b>
                    {count} <small>менеджеров</small>
                  </b>
                </div>
                <input
                  type="range"
                  min="4"
                  max="20"
                  value={count}
                  onChange={(e) => setCount(+e.target.value)}
                />
                <div className="range-labels">
                  <span>4</span>
                  <span>20</span>
                </div>
              </div>
              <div className="control">
                <div>
                  <label>Резерв</label>
                  <b>
                    {reserve}
                    <small>%</small>
                  </b>
                </div>
                <input
                  type="range"
                  min="0"
                  max="40"
                  value={reserve}
                  onChange={(e) => setReserve(+e.target.value)}
                />
                <div className="range-labels">
                  <span>0%</span>
                  <span>40%</span>
                </div>
              </div>
              <div className="control">
                <div>
                  <label>Полезное время / смена</label>
                  <b>
                    {hours}
                    <small> часов</small>
                  </b>
                </div>
                <input
                  type="range"
                  min="5"
                  max="8"
                  value={hours}
                  onChange={(e) => setHours(+e.target.value)}
                />
                <div className="range-labels">
                  <span>5 ч</span>
                  <span>8 ч</span>
                </div>
              </div>
              <div className="control schedule">
                <label>График работы</label>
                <div className="segmented">
                  {[5, 6].map((v) => (
                    <button
                      className={schedule === v ? 'selected' : ''}
                      onClick={() => setSchedule(v)}
                    >
                      {v === 5 ? '5/2' : '6/1'}
                    </button>
                  ))}
                </div>
                <small>{schedule} смен в неделю</small>
              </div>
            </div>
            <div className="calc-results">
              <div className="result primary-result">
                <span>ТРЕБУЕМЫЙ ШТАТ С РЕЗЕРВОМ</span>
                <strong>
                  {staff.required}
                  <small> чел.</small>
                </strong>
                <em>
                  База {staff.base} + резерв {reserve}%
                </em>
              </div>
              <div className="result">
                <span>ТЕКУЩИЙ ШТАТ</span>
                <strong>
                  {count}
                  <small> чел.</small>
                </strong>
                <em>{schedule === 5 ? 'График 5/2' : 'График 6/1'}</em>
              </div>
              <div className="result">
                <span>{baseReserve < 0 ? 'ДЕФИЦИТ К БАЗОВОЙ ПОТРЕБНОСТИ' : 'РЕЗЕРВ К БАЗОВОЙ ПОТРЕБНОСТИ'}</span>
                <strong className={baseReserve < 0 ? 'red' : ''}>
                  {Math.abs(baseReserve)}
                  <small> чел.</small>
                </strong>
                <em>
                  {targetGap < 0
                    ? `Дефицит ${Math.abs(targetGap)} чел. до рекомендуемого штата`
                    : targetGap > 0
                      ? `Избыток ${targetGap} чел. сверх рекомендуемого штата`
                      : 'Текущий штат соответствует рекомендуемому'}
                </em>
              </div>
              <div className="result">
                <span>ЗАГРУЗКА К БАЗОВОЙ ПОТРЕБНОСТИ</span>
                <strong>
                  {load}
                  <small>%</small>
                </strong>
                <em>Укомплектованность целевого штата: {staffingRate}%</em>
              </div>
            </div>
            <section className="outsourcing-summary" aria-labelledby="outsourcing-title">
              <h3 id="outsourcing-title">Текущая эффективность аутсорсинга</h3>
              <div className="outsourcing-metrics">
                <div><span>Менеджеров в штате подрядчика</span><b>12</b></div>
                <div><span>Менеджеров в смене, в среднем</span><b>9,2</b></div>
                <div><span>Попыток звонка на менеджера в день</span><b>96</b></div>
                <div><span>Сообщений на менеджера в день</span><b>118</b></div>
                <div><span>Телефонная активность, включая гудки</span><b>128 <small>мин/день</small></b></div>
                <div><span>Зафиксированная активность на менеджера</span><b>6,2 <small>ч/день</small></b></div>
              </div>
            </section>
            <div className="formula">
              Расчёт: 336 полезных часов в неделю ÷ ({schedule} смен × {hours} ч) = {staff.base}{' '}
              чел. × резерв {reserve}% → <b>{staff.required} менеджеров</b>
            </div>
          </section>
          <section className="recommend">
            <div className="recommend-icon">
              <ShieldCheck size={22} />
            </div>
            <div className="recommend-copy">
              <div className="eyebrow">ИТОГОВАЯ РЕКОМЕНДАЦИЯ</div>
              <h2>Переходить поэтапно</h2>
              <p>
                Целевой штат — 12 менеджеров. Собственная команда даст контроль над скоростью
                реакции и качеством обработки лидов.
              </p>
            </div>
            <button onClick={() => setModal(true)}>
              Показать рекомендацию <ArrowRight size={16} />
            </button>
          </section>
          <footer>
            NovaSkill Insights <span>•</span> Управленческая аналитика{' '}
            <span className="foot-right">Модель на основе предоставленных данных</span>
          </footer>
        </div>
      </main>
      {modal && (
        <div className="overlay" onClick={() => setModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <button className="close" onClick={() => setModal(false)} aria-label="Закрыть">
              <X size={19} />
            </button>
            <div className="eyebrow">УПРАВЛЕНЧЕСКОЕ РЕШЕНИЕ</div>
            <h2>Переход на собственную команду</h2>
            <p className="modal-lead">
              Рекомендуется поэтапно сформировать отдел целевым штатом <b>12 менеджеров</b>.
            </p>
            <ul>
              <li>Поток тёплых контактов вырос на 91% с июня по август.</li>
              <li>64% обращений поступают вечером, с 18:30 до 22:30.</li>
              <li>Медиана первого касания — 8 часов 40 минут.</li>
              <li>Только 6% заявок получают ответ за 15 минут.</li>
            </ul>
            <div className="caveat">
              Финансовая выгода перехода не доказана: нет данных о стоимости аутсорсинга и расходах
              на собственный отдел.
            </div>
            <button className="modal-done" onClick={() => setModal(false)}>
              Понятно
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
createRoot(document.getElementById('root')!).render(<App />);
