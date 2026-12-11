/** Static diagram of how wind forms (sea breeze by day). Arrows show direction (R-SC-03). */
export function WindFormationDiagram() {
  return (
    <figure className="grid gap-3 rounded-(--radius-card) bg-surface p-4 shadow-(--shadow-card)">
      <svg
        viewBox="0 0 400 240"
        role="img"
        aria-labelledby="wind-diagram-title wind-diagram-desc"
        className="mx-auto w-full max-w-xl"
      >
        <title id="wind-diagram-title">การเกิดลม</title>
        <desc id="wind-diagram-desc">
          แดดทำให้พื้นดินร้อน อากาศเหนือพื้นดินร้อนจึงลอยตัวสูงขึ้น อากาศเย็นเหนือทะเลเคลื่อนเข้ามาแทนที่
          เกิดเป็นลมพัดจากทะเลเข้าหาฝั่ง
        </desc>
        <defs>
          <marker
            id="wind-arrow"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M0 0 L10 5 L0 10 z" fill="#243047" />
          </marker>
        </defs>
        <rect width="400" height="240" fill="#e0f2fe" />
        <circle cx="350" cy="40" r="24" fill="#facc15" />
        <rect x="0" y="180" width="190" height="60" fill="#38bdf8" />
        <rect x="190" y="180" width="210" height="60" fill="#a16207" />
        <text x="95" y="215" textAnchor="middle" fontSize="16" fill="#0c4a6e">
          ทะเล (เย็นกว่า)
        </text>
        <text x="295" y="215" textAnchor="middle" fontSize="16" fill="#fff">
          พื้นดิน (ร้อนกว่า)
        </text>
        <path d="M295 165 V70" stroke="#dc2626" strokeWidth="5" markerEnd="url(#wind-arrow)" />
        <text x="282" y="130" textAnchor="end" fontSize="14" fill="#b91c1c">
          อากาศร้อนลอยขึ้น
        </text>
        <path d="M40 165 H250" stroke="#2563eb" strokeWidth="5" markerEnd="url(#wind-arrow)" />
        <text x="20" y="150" fontSize="14" fill="#1d4ed8">
          อากาศเย็นเคลื่อนเข้ามาแทนที่ = ลม
        </text>
      </svg>
      <figcaption className="text-center text-muted">
        ลมพัดจากบริเวณที่อากาศเย็นกว่า ไปยังบริเวณที่อากาศร้อนกว่า
      </figcaption>
    </figure>
  );
}
