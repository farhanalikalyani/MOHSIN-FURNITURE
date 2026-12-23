/** A field people never see. Automated spam tends to fill it in, and the form then refuses to send. */
export function Honeypot({ name, value, onChange }: { name: string; value: string; onChange: (event: { target: { value: string } }) => void }) {
  return (
    <div hidden>
      <label>Leave this empty <input name={name} value={value} onChange={onChange} tabIndex={-1} autoComplete="off" /></label>
    </div>
  )
}
