const gmailInput = document.querySelector('#gmail_input')
const gmailButton = document.querySelector('#gmail_button')
const gmailResult = document.querySelector('#gmail_result')

const gmailRegex = /^[a-zA-z0-9._%+-]+@gmail\.com$/

gmailButton.addEventListener('click', () => {
  if(gmailRegex.test(gmailInput.value.trim())) {
    gmailResult.textContent = "OK"
    gmailResult.style.color = 'green'
  } else {
    gmailResult.textContent = "NOT OK"
    gmailResult.style.color = 'red'
    
  }
})

const childBlock = document.querySelector('.child_block')
const parentBlock = document.querySelector('.parent_block')

const maxRight = parentBlock.clientWidth - childBlock.offsetWidth
const maxDown = parentBlock.clientHeight - childBlock.offsetHeight
console.log(maxRight, maxDown)

const speed = 3
let blockPosRight = 0
let blockPosBottom = 0
let direction = 'right'

const moveBlock = () => {
  if (direction === 'right') {
    blockPosRight += speed
    if (blockPosRight >= maxRight) {
      blockPosRight = maxRight
      direction = 'down'
    }
  } else if (direction === 'down') {
    blockPosBottom += speed
    if (blockPosBottom >= maxDown) {
      blockPosBottom = maxDown
      direction = 'left'
    }
  } else if (direction === 'left') {
    blockPosRight -= speed
    if (blockPosRight <= 0) {
      blockPosRight = 0
      direction = 'up'
    }
  } else if (direction === 'up') {
    blockPosBottom -= speed
    if (blockPosBottom <= 0) {
      blockPosBottom = 0
      direction = 'right'
    }
  }

  childBlock.style.left = `${blockPosRight}px`
  childBlock.style.top = `${blockPosBottom}px`
  requestAnimationFrame(moveBlock)
}

moveBlock()


const seconds = document.querySelector('#seconds')
const startBtn = document.querySelector('#start')
const stopBtn = document.querySelector('#stop')
const resetBtn = document.querySelector('#reset')

let count = 0
let intervalID = null

const start = () => {
  if(!intervalID) {
    intervalID = setInterval(() => {
    count++
    seconds.textContent = count
    }, 1000)
  }
}

const stop = () => {
  clearInterval(intervalID)
  intervalID = null
}

const reset = () => {
  stop()
  count = 0
  seconds.textContent = count
}

startBtn.addEventListener("click", start)
stopBtn.addEventListener("click", stop)
resetBtn.addEventListener("click", reset)