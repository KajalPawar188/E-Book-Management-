import { useApp } from '../context/useApp'

export default function Toast() {
  const { toastMessage } = useApp()
  if (!toastMessage) return null

  return <div id="toast">{toastMessage}</div>
}
