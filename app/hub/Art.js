// Hình bìa và ảnh xem trước vẽ bằng SVG nội bộ, chuyển từ bản mô phỏng UX V2.3.1.
// Dải chữ dưới hình: "PROSUMER" khi tài nguyên đã có liên kết, "SẮP CÓ" khi đang biên soạn.

function ribbon(text) {
  return (
    '<rect x="6" y="132" width="108" height="22" fill="#C6A04B"/>' +
    '<text class="rb" x="60" y="147" text-anchor="middle" font-size="9" font-weight="700" fill="#1C1C1C" letter-spacing="1.2">' +
    text +
    '</text>'
  );
}

function coverInner(kind, text) {
  let g = '';
  if (kind === 'mindset') {
    g = '<circle cx="60" cy="66" r="36" fill="none" stroke="#89651D" stroke-width="1.6"/><circle cx="60" cy="66" r="25" fill="none" stroke="#C6A04B" stroke-width="1.8"/><circle cx="60" cy="66" r="13" fill="url(#g-gold)"/><path d="M60 20v6M60 106v6M14 66h6M100 66h6M27 33l4 4M89 99l4 4M93 33l-4 4M31 99l-4 4" stroke="#E8CF8A" stroke-width="2" stroke-linecap="round"/>';
  } else if (kind === 's3') {
    g = '<rect x="24" y="86" width="22" height="32" rx="3" fill="#89651D"/><rect x="50" y="64" width="22" height="54" rx="3" fill="#C6A04B"/><rect x="76" y="40" width="22" height="78" rx="3" fill="url(#g-gold)"/><path d="M18 122h84" stroke="#E8CF8A" stroke-width="1.6"/><g font-size="13" font-weight="700" text-anchor="middle" fill="#1C1C1C"><text x="35" y="110">S</text><text x="61" y="110">S</text><text x="87" y="110">S</text></g>';
  } else if (kind === 'intro') {
    for (let i = 0; i < 3; i++) {
      const y = 30 + i * 30;
      g += `<rect x="22" y="${y}" width="16" height="16" rx="3" fill="none" stroke="#C6A04B" stroke-width="1.8"/><path d="M25 ${y + 8}l3.5 3.5 6-7" fill="none" stroke="#E8CF8A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><rect x="46" y="${y + 2}" width="52" height="4" rx="2" fill="#C6A04B"/><rect x="46" y="${y + 10}" width="34" height="4" rx="2" fill="#89651D"/>`;
    }
  } else if (kind === 'books') {
    g = '<rect x="22" y="54" width="22" height="66" rx="2" fill="#C6A04B"/><rect x="48" y="38" width="24" height="82" rx="2" fill="url(#g-gold)"/><rect x="76" y="58" width="22" height="62" rx="2" fill="#89651D"/><path d="M22 68h22M22 104h22M48 54h24M48 102h24M76 72h22M76 106h22" stroke="#1C1C1C" stroke-width="2"/><path d="M16 120h88" stroke="#E8CF8A" stroke-width="2"/>';
  } else {
    g = '<path d="M60 32l26 15v30L60 92 34 77V47z" fill="none" stroke="#C6A04B" stroke-width="2"/><circle cx="60" cy="62" r="10" fill="url(#g-gold)"/><path d="M60 32v-8M60 92v8M34 47l-7-4M86 47l7-4M34 77l-7 4M86 77l7 4" stroke="#E8CF8A" stroke-width="2" stroke-linecap="round"/>';
  }
  return (
    '<rect width="120" height="160" rx="8" fill="#1C1C1C"/><rect x="6" y="6" width="108" height="148" rx="5" fill="none" stroke="#C6A04B" stroke-width="1.2"/>' +
    g +
    ribbon(text)
  );
}

function thumbInner(kind, text) {
  let v = '';
  if (kind === 'form') {
    v = '<rect x="70" y="30" width="100" height="8" rx="4" fill="#1C1C1C"/><rect x="85" y="44" width="70" height="5" rx="2.5" fill="#BDB39A"/><rect x="60" y="58" width="120" height="14" rx="5" fill="#FAF7EF" stroke="#C6A04B"/><rect x="60" y="78" width="120" height="14" rx="5" fill="#FAF7EF" stroke="#C6A04B"/><rect x="72" y="100" width="96" height="18" rx="9" fill="url(#g-gold)"/>';
  } else if (kind === 'thanks') {
    v = '<circle cx="120" cy="56" r="22" fill="url(#g-gold)"/><path d="M109 56l8 8 14-16" fill="none" stroke="#1C1C1C" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><rect x="70" y="90" width="100" height="8" rx="4" fill="#1C1C1C"/><rect x="85" y="104" width="70" height="5" rx="2.5" fill="#BDB39A"/>';
  } else {
    v = '<rect x="16" y="36" width="110" height="9" rx="4" fill="#1C1C1C"/><rect x="16" y="52" width="86" height="9" rx="4" fill="#1C1C1C"/><rect x="16" y="70" width="120" height="5" rx="2.5" fill="#BDB39A"/><rect x="16" y="80" width="100" height="5" rx="2.5" fill="#BDB39A"/><rect x="16" y="96" width="62" height="18" rx="9" fill="url(#g-gold)"/><rect x="150" y="34" width="74" height="76" rx="8" fill="#1C1C1C"/><circle cx="187" cy="66" r="16" fill="none" stroke="#C6A04B" stroke-width="2"/><circle cx="187" cy="66" r="7" fill="url(#g-gold)"/>';
  }
  return (
    '<rect width="240" height="150" rx="10" fill="#FFFFFF"/><path d="M0 10a10 10 0 0110-10h220a10 10 0 0110 10v10H0z" fill="#EFE6CF"/><circle cx="12" cy="10" r="3" fill="#C6A04B"/><circle cx="22" cy="10" r="3" fill="#E8CF8A"/><circle cx="32" cy="10" r="3" fill="#89651D"/><rect x="52" y="5" width="130" height="10" rx="5" fill="#FFFFFF"/>' +
    v +
    '<rect x="150" y="128" width="84" height="16" rx="4" fill="#1C1C1C"/><text class="rb" x="192" y="139.5" text-anchor="middle" font-size="8" font-weight="700" fill="#E8CF8A" letter-spacing="1">' +
    text +
    '</text>'
  );
}

const label = (r) => (r.url ? 'PROSUMER' : 'SẮP CÓ');

export function Cover({ r }) {
  return (
    <svg
      className="cover"
      viewBox="0 0 120 160"
      aria-hidden="true"
      focusable="false"
      dangerouslySetInnerHTML={{ __html: coverInner(r.cover, label(r)) }}
    />
  );
}

export function Thumb({ r }) {
  return (
    <svg
      className="thumb"
      viewBox="0 0 240 150"
      aria-hidden="true"
      focusable="false"
      dangerouslySetInnerHTML={{ __html: thumbInner(r.thumb, label(r)) }}
    />
  );
}
