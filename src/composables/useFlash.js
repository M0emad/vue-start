import swal from 'sweetalert'

export function useFlash() {
  function flash(message = 'Welcome to your Vue.js app!') {
    swal('Welcome!', message, 'success')
  }
  return { flash }
}
