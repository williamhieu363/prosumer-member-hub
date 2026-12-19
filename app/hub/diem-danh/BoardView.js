'use client';
import { Ico } from '../Sprite';
import { Sec } from '../parts';
import { BADGE_GROUPS, MICRO_KIND, actionGroupLabel, dayLabel, longDate } from '../../../lib/diemdanh';

const ext = { target: '_blank', rel: 'noopener noreferrer' };

// Phần hiển thị của màn hình Điểm danh, tách riêng để kiểm thử với dữ liệu mẫu.
export default function BoardView({ board, micro, err, busy, panel, setPanel, tap, setMicroDone, refreshMicro, openJournal, viewAs }) {
  const { level, week, days, actions, map, badges } = board;
  const pct = Math.min(100, Math.round((week.points / level.target) * 100));
  const left = Math.max(0, level.target - week.points);
  const earned = badges.reduce((s, g) => s + g.earned, 0);
  const totalBadges = badges.length * board.badge_steps.length;
  const microDone = micro.filter((x) => x.done).length;

  return (
    <div className="dd">
      <div className="dd-head">
        <h1>Điểm danh hôm nay</h1>
        <p>{longDate(board.today)} · Bấm ngay khi làm xong một việc</p>
        {viewAs && <p className="note">Bảng này là số liệu thật của tài khoản anh/chị, không đổi theo "Xem như".</p>}
      </div>

      <section className="dd-card" aria-label="Cấp và điểm tuần">
        <div className="dd-level">
          <span className="dd-lvn" aria-hidden="true">{level.n}</span>
          <span><span className="dd-sm">Cấp hiện tại</span><strong>{level.name}</strong></span>
        </div>
        <div className="dd-bar" role="progressbar" aria-valuemin={0} aria-valuemax={level.target} aria-valuenow={week.points}
          aria-label={`Điểm tuần ${week.points} trên ${level.target}`}>
          <span style={{ width: pct + '%' }} />
        </div>
        <div className="dd-row">
          <strong>Tuần này {week.points} / {level.target} điểm</strong>
          <span className="dd-sm">{left ? `Còn ${left} điểm tới chuẩn` : 'Đã đạt chuẩn tuần'}</span>
        </div>
        <div className="dd-stats">
          <div><span className="dd-sm">Tháng này</span><strong>{board.month_count} lần</strong></div>
          <div><span className="dd-sm">Tích lũy</span><strong>{board.total_count} lần</strong></div>
        </div>
        <ol className="dd-days" aria-label="Các ngày đã điểm danh trong tuần">
          {days.map((d) => {
            const today = d.date === board.today;
            return (
              <li key={d.date} className={(d.done ? 'on' : '') + (today ? ' today' : '')}>
                <span className="dd-sm">{dayLabel(d.date)}</span>
                <span className="dot" aria-label={d.done ? 'Đã điểm danh' : today ? 'Hôm nay, chưa điểm danh' : 'Chưa điểm danh'}>
                  {d.done ? <Ico name="check" /> : ''}
                </span>
              </li>
            );
          })}
        </ol>
      </section>

      {err && <p className="note bad" role="alert">{err}</p>}

      <Sec title="7 hành động 3S và học" icon="3s">
        <ul className="dd-acts">
          {actions.map((a) => (
            <li key={a.code}>
              <div className="dd-act-t">
                <span className="dd-grp">{actionGroupLabel(a.grp)} · {a.code}</span>
                <strong>{a.name}</strong>
                <span className="dd-sm">{a.hint}</span>
              </div>
              <div className="dd-act-b">
                {a.source === 'manual' ? (
                  <>
                    <button type="button" className="dd-plus" disabled={!!busy || a.today >= a.cap}
                      onClick={() => tap(a.code, 1)} aria-label={`Ghi thêm một lần ${a.name}`}>+1</button>
                    {a.today > 0 && (
                      <button type="button" className="dd-minus" disabled={!!busy}
                        onClick={() => tap(a.code, -1)} aria-label={`Bớt một lần ${a.name} vừa ghi nhầm`}>Bớt 1</button>
                    )}
                  </>
                ) : (
                  <span className="dd-auto">Tự ghi</span>
                )}
                <span className="dd-sm" aria-live="polite">Hôm nay {a.today}</span>
              </div>
            </li>
          ))}
        </ul>
        <p className="dd-sm">Mỗi lần bấm là một lần. Điểm tính theo hệ số trong Bảng điểm tuần. PV không có nút và không tính điểm.</p>
      </Sec>

      <div className="dd-tiles">
        <button type="button" aria-expanded={panel === 'map'} onClick={() => setPanel(panel === 'map' ? '' : 'map')}>
          <Ico name="flag" /><span>Bản đồ 90 ngày</span><span className="dd-sm">{map.done}/{map.total}</span>
        </button>
        <button type="button" aria-expanded={panel === 'badges'} onClick={() => setPanel(panel === 'badges' ? '' : 'badges')}>
          <Ico name="star" /><span>Huy hiệu</span><span className="dd-sm">{earned}/{totalBadges}</span>
        </button>
        <div className="dd-soon">
          <Ico name="team" /><span>Xếp hạng tuần</span><span className="badge soon">Sắp có</span>
        </div>
      </div>

      {panel === 'map' && (
        <Sec title="Bản đồ 90 ngày" icon="flag">
          <p className="dd-sm">Mỗi ô là một bài đã hoàn thành trên Học viện. Cứ 7 ô là một mốc. Lỡ ngày nào cũng không mất ô đã có.</p>
          <ol className="dd-map" aria-label={`Đã đi ${map.done} trên ${map.total} ô`}>
            {Array.from({ length: map.total }, (_, i) => {
              const n = i + 1;
              const cls = (n <= map.done ? 'on' : '') + (n === map.done + 1 ? ' next' : '') + (n % map.step === 0 ? ' mile' : '');
              return <li key={n} className={cls} aria-hidden="true">{n % map.step === 0 ? <Ico name="star" /> : ''}</li>;
            })}
          </ol>
        </Sec>
      )}

      {panel === 'badges' && (
        <Sec title="Huy hiệu mốc" icon="star">
          <p className="dd-sm">Mốc giống nhau cho mọi nhóm: {board.badge_steps.join(', ')} lần.</p>
          <div className="dd-badges">
            {badges.map((g) => (
              <div key={g.grp} className="panel">
                <h3>{BADGE_GROUPS[g.grp]}</h3>
                <p className="dd-sm">{g.count} lần · {g.next ? `mốc kế: ${g.next}` : 'đã đạt mốc cao nhất'}</p>
                <ul className="dd-steps">
                  {board.badge_steps.map((s) => (
                    <li key={s} className={g.count >= s ? 'on' : ''}>
                      <span className="vh">{g.count >= s ? 'Đã đạt' : 'Chưa đạt'} </span>{s}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Sec>
      )}

      <Sec title={`10 việc nhỏ hôm nay · ${microDone}/${micro.length}`} icon="log">
        {micro.length === 0 ? (
          <div className="empty"><p>BTC chưa thêm nội dung cho mục này. Khi có, mỗi ngày anh/chị nhận 10 việc nhỏ dưới 5 phút.</p></div>
        ) : (
          <>
            <p className="dd-sm">Việc nhỏ cộng vào huy hiệu, không cộng vào điểm chuẩn tuần. Bình luận bằng lời của chính mình, không dùng câu mẫu giống nhau.</p>
            <ul className="dd-micro">
              {micro.map((m) => (
                <li key={m.id} className={m.done ? 'done' : ''}>
                  <div>
                    <span className="dd-grp">{MICRO_KIND[m.kind] || 'Nội dung'} · {m.minutes} phút</span>
                    <a href={m.url} {...ext}>{m.title}</a>
                    {m.task && <span className="dd-sm">{m.task}</span>}
                  </div>
                  <button type="button" className={'btn sm' + (m.done ? '' : ' pri')} aria-pressed={m.done}
                    onClick={() => setMicroDone(m)}>{m.done ? 'Đã xong' : 'Hoàn thành'}</button>
                </li>
              ))}
            </ul>
            <button type="button" className="btn mt8" onClick={refreshMicro}><Ico name="reset" /> Làm mới</button>
          </>
        )}
      </Sec>

      <button type="button" className="btn dd-wide" onClick={openJournal}>Ghi nhật ký hôm nay</button>

      <div className="dd-more">
        <details className="panel">
          <summary>Vì sao điểm danh mỗi ngày</summary>
          <p>Ghi ngay khi làm xong giúp anh chị thấy mình đều đặn đến đâu, và Bảng điểm tuần tự cộng, không phải điền biểu mẫu cuối tuần.</p>
        </details>
        <details className="panel">
          <summary>Điều cần lưu ý khi làm</summary>
          <p>Không hứa hẹn thu nhập. Không nói sản phẩm chữa bệnh. Chỉ bấm cho việc đã làm thật.</p>
        </details>
      </div>
    </div>
  );
}
