
  const exprEl = document.getElementById('expr')
  const valueEl = document.getElementById('value')

  let expr = ''
  let current = ''

  function updateScreen(){
    exprEl.textContent = expr || '\u00A0'
    valueEl.textContent = current || '0'
  }

  function safeEval(s){
    if(!/^[0-9+\-/().\s]$/.test(s)) throw new Error('Carácter inválido')
    return Function('return ('+s+')')()
  }

  function press(key){

    // 🛑 No evaluar si la expresión termina en un operador
    if (key === '=' && /[+\-*/]$/.test(expr + current)) {
      return; 
    }

    if(key === 'C'){
      expr = ''
      current = ''
    } else if(key === 'CE'){
      current = ''
    } else if(key === 'back'){
      if(current) current = current.slice(0,-1)
      else expr = expr.slice(0,-1)
    } else if(key === '='){
      try{
        const toEval = (expr + current)
          .replace(/÷/g,'/')
          .replace(/×/g,'*')

        const result = safeEval(toEval)

        expr = ''
        current = String(result)
      }catch(e){
        current = 'Error'
      }
    } else if(/[0-9.]/.test(key)){
      if(key === '.' && current.includes('.')) return
      current += key
    } else {
      if(current === '' && expr === '' && (key === '+' || key === '*' || key === '/')){
        if(key !== '-') return
      }
      expr += current + key
      current = ''
    }
    updateScreen()
  }

  window.addEventListener('keydown', (e)=>{
    const k = e.key
    if((/^[0-9]$/).test(k)) press(k)
    else if(k === 'Enter') { e.preventDefault(); press('=') }
    else if(k === 'Backspace') press('back')
    else if(k === 'Delete') press('C')
    else if(k === '.') press('.')
    else if(k === '+'||k === '-'||k === '*'||k === '/') press(k)
    else if(k === '('||k === ')') press(k)
  })

  updateScreen()