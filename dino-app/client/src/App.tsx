import { useCallback, useEffect, useRef, useState } from 'react'

interface Obstacle {
  id: number
  type: string
  element: HTMLDivElement
  animationDuration: number
}

const DinoGame = () => {
  const dinoRef = useRef<HTMLDivElement>(null)
  const gameContainerRef = useRef<HTMLDivElement>(null)
  const gameLoopRef = useRef<NodeJS.Timeout | null>(null)
  const obstacleIntervalRef = useRef<NodeJS.Timeout | null>(null)

  const [isGameRunning, setIsGameRunning] = useState(false)
  const [isJumping, setIsJumping] = useState(false)
  const [score, setScore] = useState(0)
  const [highScore, setHighScore] = useState(() => {
    if (typeof window !== 'undefined') {
      return Number(localStorage.getItem('dinoHighScore')) || 0
    }
    return 0
  })
  const [gameSpeed, setGameSpeed] = useState(2000)
  const [obstacles, setObstacles] = useState<Obstacle[]>([])
  const [showGameOverModal, setShowGameOverModal] = useState(false)
  const [showStartButton, setShowStartButton] = useState(true)
  const [showRestartButton, setShowRestartButton] = useState(false)
  const [isNewRecord, setIsNewRecord] = useState(false)
  const [restartButtonDisabled, setRestartButtonDisabled] = useState(false)

  const getRandomObstacle = useCallback(() => {
    const obstacleTypes = ['🌵', '🪨', '🌲', '🚧', '⚡']
    return obstacleTypes[Math.floor(Math.random() * obstacleTypes.length)]
  }, [])

  const updateScore = useCallback((newScore: number) => {
    setScore(newScore)
  }, [])

  const isColliding = useCallback((rect1: DOMRect, rect2: DOMRect) => {
    return !(
      rect1.right < rect2.left ||
      rect1.left > rect2.right ||
      rect1.bottom < rect2.top ||
      rect1.top > rect2.bottom
    )
  }, [])

  // biome-ignore lint/correctness/useExhaustiveDependencies: gameOver is defined as regular function to avoid circular dependency
  const checkCollisions = useCallback(() => {
    if (!dinoRef.current || !isGameRunning) return

    const dinoRect = dinoRef.current.getBoundingClientRect()

    obstacles.forEach(obstacle => {
      const obstacleRect = obstacle.element.getBoundingClientRect()

      if (isColliding(dinoRect, obstacleRect)) {
        // 衝突した障害物を停止＆ハイライト
        obstacle.element.style.animationPlayState = 'paused'
        obstacle.element.style.filter = 'brightness(1.5) drop-shadow(0 0 10px red)'
        gameOver()
      }
    })
  }, [obstacles, isGameRunning, isColliding])

  const gameOver = () => {
    setIsGameRunning(false)
    if (gameContainerRef.current) {
      gameContainerRef.current.classList.add('paused', 'game-over')
    }

    if (gameLoopRef.current) clearInterval(gameLoopRef.current)
    if (obstacleIntervalRef.current) clearInterval(obstacleIntervalRef.current)

    // リスタートボタンを無効化（余韻中の誤操作防止）
    setRestartButtonDisabled(true)

    // 恐竜を少し落ち込んだ姿にする演出
    if (dinoRef.current) {
      dinoRef.current.style.transform = 'scaleX(-1) rotate(10deg)'
      dinoRef.current.style.filter = 'brightness(0.7)'
    }

    // Update high score
    if (score > highScore) {
      const newHighScore = score
      setHighScore(newHighScore)
      if (typeof window !== 'undefined') {
        localStorage.setItem('dinoHighScore', newHighScore.toString())
      }
      setIsNewRecord(true)
    } else {
      setIsNewRecord(false)
    }

    // 余韻を楽しむために2秒後にゲームオーバーモーダル表示
    setTimeout(() => {
      setRestartButtonDisabled(false)
      setShowGameOverModal(true)
    }, 2000)
  }

  // biome-ignore lint/correctness/useExhaustiveDependencies: createObstacle is defined as regular function to avoid circular dependency
  const update = useCallback(() => {
    if (!isGameRunning) return

    // Update score
    const newScore = score + 1
    updateScore(newScore)

    // Increase game speed every 100 points
    if (newScore % 100 === 0 && gameSpeed > 1000) {
      const newGameSpeed = gameSpeed - 100
      setGameSpeed(newGameSpeed)
      if (obstacleIntervalRef.current) {
        clearInterval(obstacleIntervalRef.current)
        obstacleIntervalRef.current = setInterval(() => createObstacle(), newGameSpeed)
      }
    }

    // Check collisions
    checkCollisions()
  }, [isGameRunning, score, gameSpeed, updateScore, checkCollisions])

  const createObstacle = () => {
    if (!gameContainerRef.current) return

    const obstacle = document.createElement('div')
    obstacle.className = 'obstacle'
    obstacle.textContent = getRandomObstacle()

    // Calculate animation duration based on current game speed
    const animationDuration = Math.max(gameSpeed / 1000, 1) // minimum 1 second
    obstacle.style.animation = `moveObstacle ${animationDuration}s linear infinite`

    gameContainerRef.current.appendChild(obstacle)

    const obstacleObj: Obstacle = {
      id: Date.now(),
      type: obstacle.textContent || '',
      element: obstacle,
      animationDuration,
    }

    setObstacles(prev => [...prev, obstacleObj])

    // Remove obstacle after animation completes
    setTimeout(() => {
      if (obstacle.parentNode) {
        obstacle.parentNode.removeChild(obstacle)
        setObstacles(prev => prev.filter(obs => obs.id !== obstacleObj.id))
      }
    }, animationDuration * 1000)
  }

  const jump = useCallback(() => {
    if (isJumping || !dinoRef.current) return

    setIsJumping(true)
    dinoRef.current.classList.add('jumping')

    // アニメーション完了後にクラスを削除（0.8秒のアニメーションに合わせて）
    setTimeout(() => {
      if (dinoRef.current) {
        dinoRef.current.classList.remove('jumping')
      }
      setIsJumping(false)
    }, 800) // CSS animationと同期
  }, [isJumping])

  // biome-ignore lint/correctness/useExhaustiveDependencies: createObstacle is a regular function, adding it causes unnecessary re-renders
  const startGame = useCallback(() => {
    setIsGameRunning(true)
    setScore(0)
    setGameSpeed(2000)
    setObstacles([])

    setShowStartButton(false)
    setShowRestartButton(true)
    setShowGameOverModal(false)

    if (gameContainerRef.current) {
      gameContainerRef.current.classList.remove('paused', 'game-over')
    }

    // 恐竜の状態をリセット
    if (dinoRef.current) {
      dinoRef.current.style.transform = 'scaleX(-1)'
      dinoRef.current.style.filter = 'none'
    }

    createObstacle()
    gameLoopRef.current = setInterval(() => update(), 50)
    obstacleIntervalRef.current = setInterval(() => createObstacle(), gameSpeed)
  }, [gameSpeed, update])

  const restartGame = useCallback(() => {
    // Clear obstacles
    obstacles.forEach(obstacle => {
      if (obstacle.element.parentNode) {
        obstacle.element.parentNode.removeChild(obstacle.element)
      }
    })
    setObstacles([])

    // Reset game state
    if (gameContainerRef.current) {
      gameContainerRef.current.classList.remove('paused', 'game-over')
    }
    setShowGameOverModal(false)

    // 恐竜の状態をリセット
    if (dinoRef.current) {
      dinoRef.current.style.transform = 'scaleX(-1)'
      dinoRef.current.style.filter = 'none'
    }

    setRestartButtonDisabled(false)

    // Start new game
    setTimeout(() => {
      startGame()
    }, 100)
  }, [obstacles, startGame])

  // Space key for jump
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space') {
        e.preventDefault()
        if (isGameRunning && !isJumping) {
          jump()
        } else if (!isGameRunning && showGameOverModal) {
          restartGame()
        }
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isGameRunning, isJumping, showGameOverModal, jump, restartGame])

  // Cleanup intervals on unmount
  useEffect(() => {
    return () => {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current)
      if (obstacleIntervalRef.current) clearInterval(obstacleIntervalRef.current)
    }
  }, [])

  // Update game loop
  useEffect(() => {
    if (isGameRunning) {
      gameLoopRef.current = setInterval(() => update(), 50)
    } else {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current)
    }

    return () => {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current)
    }
  }, [isGameRunning, update])

  return (
    <div className="bg-gray-900 min-h-screen flex items-center justify-center p-4">
      <div className="max-w-4xl w-full">
        {/* Header */}
        <div className="text-center mb-6">
          <h1 className="text-4xl font-bold text-white mb-2">🦕 Dino Jump Game</h1>
          <p className="text-gray-300">スペースキーでジャンプして障害物を避けよう！</p>
        </div>

        {/* Score Display */}
        <div className="flex justify-between items-center mb-4">
          <div className="bg-white/10 backdrop-blur rounded-lg px-4 py-2 text-white">
            <span className="text-sm text-gray-300">スコア:</span>
            <span className="text-xl font-bold ml-2">{score}</span>
          </div>
          <div className="bg-white/10 backdrop-blur rounded-lg px-4 py-2 text-white">
            <span className="text-sm text-gray-300">ハイスコア:</span>
            <span className="text-xl font-bold ml-2">{highScore}</span>
          </div>
        </div>

        {/* Game Area */}
        <div
          ref={gameContainerRef}
          className="game-container relative w-full h-80 rounded-xl shadow-2xl overflow-hidden"
        >
          {/* Sky with clouds - より自然な散らばり */}
          <div
            className="cloud"
            style={{
              top: '15px',
              right: '180px',
              fontSize: '25px',
              opacity: 0.6,
              animationDuration: '12s',
            }}
          >
            ☁️
          </div>
          <div
            className="cloud"
            style={{
              top: '45px',
              right: '350px',
              fontSize: '35px',
              opacity: 0.8,
              animationDuration: '8s',
            }}
          >
            ☁️
          </div>
          <div
            className="cloud"
            style={{
              top: '25px',
              right: '580px',
              fontSize: '20px',
              opacity: 0.5,
              animationDuration: '15s',
            }}
          >
            ☁️
          </div>
          <div
            className="cloud"
            style={{
              top: '60px',
              right: '120px',
              fontSize: '28px',
              opacity: 0.7,
              animationDuration: '10s',
            }}
          >
            ☁️
          </div>
          <div
            className="cloud"
            style={{
              top: '8px',
              right: '450px',
              fontSize: '22px',
              opacity: 0.4,
              animationDuration: '18s',
            }}
          >
            ☁️
          </div>
          <div
            className="cloud"
            style={{
              top: '38px',
              right: '750px',
              fontSize: '32px',
              opacity: 0.6,
              animationDuration: '9s',
            }}
          >
            ☁️
          </div>
          <div
            className="cloud"
            style={{
              top: '70px',
              right: '280px',
              fontSize: '18px',
              opacity: 0.5,
              animationDuration: '14s',
            }}
          >
            ☁️
          </div>
          <div
            className="cloud"
            style={{
              top: '12px',
              right: '650px',
              fontSize: '26px',
              opacity: 0.7,
              animationDuration: '11s',
            }}
          >
            ☁️
          </div>

          {/* Ground */}
          <div className="ground" />

          {/* Dino */}
          <div ref={dinoRef} className="dino">
            🦕
          </div>

          {/* Sun */}
          <div className="absolute top-4 right-4 text-4xl">☀️</div>
        </div>

        {/* Game Controls */}
        <div className="text-center mt-6">
          {showStartButton && (
            <button
              type="button"
              onClick={startGame}
              className="bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-8 rounded-lg shadow-lg transition-all duration-200 mr-4"
            >
              🎮 ゲーム開始
            </button>
          )}
          {showRestartButton && (
            <button
              type="button"
              onClick={restartGame}
              disabled={restartButtonDisabled}
              className={`bg-blue-500 text-white font-bold py-3 px-8 rounded-lg shadow-lg transition-all duration-200 ${
                restartButtonDisabled ? 'opacity-50 cursor-not-allowed' : 'hover:bg-blue-600'
              }`}
            >
              🔄 リスタート
            </button>
          )}
        </div>

        {/* Instructions */}
        <div className="bg-white/5 backdrop-blur rounded-lg p-4 mt-6 text-center">
          <p className="text-gray-300 mb-2">📖 操作方法:</p>
          <div className="flex justify-center space-x-6 text-sm text-gray-400">
            <span>⌨️ スペースキー: ジャンプ</span>
            <span>🎯 目標: 障害物を避ける</span>
            <span>📈 スコア: 時間経過で増加</span>
          </div>
        </div>

        {/* Game Over Modal */}
        {showGameOverModal && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur flex items-center justify-center z-50">
            <div className="bg-white rounded-xl p-8 text-center max-w-md mx-4 shadow-2xl">
              <div className="text-6xl mb-4">💥</div>
              <h2 className="text-2xl font-bold text-gray-800 mb-2">ゲームオーバー！</h2>
              <p className="text-gray-600 mb-4">
                スコア: <span className="font-bold text-blue-600">{score}</span>
              </p>
              {isNewRecord && <p className="text-sm text-green-600 font-semibold mb-4">🎉 新記録達成！</p>}
              <button
                type="button"
                onClick={restartGame}
                className="bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-6 rounded-lg transition-colors"
              >
                もう一度プレイ
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default DinoGame
