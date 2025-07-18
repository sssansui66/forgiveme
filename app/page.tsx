'use client'

import { useState, useEffect } from 'react'

// 主页面组件
export default function HomePage() {
  // 页面状态管理：'ask' | 'success'
  const [pageState, setPageState] = useState<'ask' | 'success'>('ask')
  // "不要"按钮点击次数，用于控制按钮缩小
  const [noClickCount, setNoClickCount] = useState<number>(0)
  // 卡片是否正在晃动
  const [isShaking, setIsShaking] = useState<boolean>(false)
  // 是否显示哭泣表情
  const [showCrying, setShowCrying] = useState<boolean>(false)

  // 点击"不要"按钮的处理函数
  function handleNoClick() {
    // 增加点击次数，最多支持10次以上
    const newCount = noClickCount + 1
    setNoClickCount(newCount)
    
    // 触发卡片晃动动画
    setIsShaking(true)
    setTimeout(() => setIsShaking(false), 600)
    
    // 显示哭泣表情
    setShowCrying(true)
    setTimeout(() => setShowCrying(false), 2000)
  }

  // 点击"和好"按钮的处理函数
  function handleYesClick() {
    // 切换到成功页面
    setPageState('success')
  }

  // 根据点击次数获取"不要"按钮的文本
  function getNoButtonText() {
    if (noClickCount === 0) return '不要'
    if (noClickCount === 1) return '真的不要'
    if (noClickCount === 2) return '考虑一下'
    if (noClickCount === 3) return '再想想'
    if (noClickCount === 4) return '求求了'
    if (noClickCount === 5) return '最后一次'
    if (noClickCount === 6) return '好吧...'
    if (noClickCount === 7) return '不理我了'
    if (noClickCount === 8) return '生气了'
    if (noClickCount === 9) return '555'
    if (noClickCount >= 10) return '😭'
  }

  // 根据点击次数获取情感文案
  function getEmotionalText() {
    if (noClickCount === 0) return "人家错了嘛~ 🥺"
    if (noClickCount === 1) return "真的很想和你和好呢 😢"
    if (noClickCount === 2) return "我会乖乖的，不要生气了好不好 🥹"
    if (noClickCount === 3) return "看在我这么可爱的份上，原谅我吧 🙏"
    if (noClickCount === 4) return "我以后再也不敢了 😿"
    if (noClickCount === 5) return "求你了，不要丢下我 💔"
    if (noClickCount === 6) return "我保证以后听你的话 🤧"
    if (noClickCount === 7) return "没有你我活不下去 😭"
    if (noClickCount === 8) return "我错得很彻底，原谅我吧 💸"
    if (noClickCount === 9) return "最后求你一次，好不好 🛐"
    if (noClickCount >= 10) return "😭😭😭 我已经哭成狗了... 🐕"
  }

  // 根据点击次数获取对应的小狗图片
  function getDogImage(): string {
    if (noClickCount === 0) return "/forgive1.jpg"
    if (noClickCount >= 1 && noClickCount <= 3) return "/forgive2.jpg"
    return "/forgive3.jpg"
  }



  // 询问页面
  if (pageState === 'ask') {
    return (
      <div className="min-h-screen flex items-center justify-center background-bubbles relative" 
           style={{background: 'linear-gradient(135deg, var(--candy-pink), var(--candy-blue), var(--candy-purple))'}}>
        <div className={`bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl p-8 max-w-md w-full text-center space-y-8 transform transition-all duration-500 ${isShaking ? 'card-shake' : ''}`}>
          {/* 可爱的小狗头像 */}
          <div className="relative">
            <div className="w-32 h-32 mx-auto mb-4 flex items-center justify-center">
              <img
                src={getDogImage()}
                alt="可爱的小狗"
                className="max-w-full max-h-full object-contain panda-blink rounded-lg"
              />
            </div>
            {/* 哭泣表情 */}
            {showCrying && (
              <div className="absolute top-2 right-2 text-3xl animate-bounce">
                😭
              </div>
            )}
          </div>
          
          {/* 祈求文字 */}
          <div className="space-y-4">
            <h1 className="text-3xl font-bold handwritten" style={{color: 'var(--love-red)'}}>
              可以跟我和好吗？
            </h1>
            <div className="text-lg heart-beat">💗</div>
            <p className="text-gray-600 text-lg leading-relaxed">
              {getEmotionalText()}
            </p>
            {noClickCount >= 1 && (
              <p className="text-sm text-gray-500 handwritten animate-pulse">
                我会乖乖听话的... 🥹
              </p>
            )}
          </div>
          
          {/* 按钮区域 */}
          <div className="flex gap-6 justify-center items-end">
            {/* "和好"按钮 - 随着不要按钮缩小而变大 */}
            <button
              onClick={handleYesClick}
              className={`
                glass-button text-white font-bold rounded-full
                transition-all duration-500 transform hover:scale-110 active:scale-95
                shadow-lg hover:shadow-2xl
                ${noClickCount === 0 ? 'px-8 py-3 text-lg' : ''}
                ${noClickCount >= 1 && noClickCount <= 2 ? 'px-10 py-4 text-xl' : ''}
                ${noClickCount >= 3 && noClickCount <= 5 ? 'px-12 py-5 text-2xl' : ''}
                ${noClickCount >= 6 && noClickCount <= 8 ? 'px-14 py-6 text-3xl glow-button' : ''}
                ${noClickCount >= 9 ? 'px-16 py-7 text-4xl glow-button' : ''}
              `}
              style={{
                background: noClickCount >= 3 
                  ? 'linear-gradient(45deg, var(--love-red), var(--candy-pink))' 
                  : 'linear-gradient(45deg, var(--candy-pink), var(--candy-purple))'
              }}
            >
              和好 💖
            </button>
            
            {/* "不要"按钮 - 逐渐缩小 */}
            <button
              onClick={handleNoClick}
              className={`
                text-white font-bold rounded-full
                transition-all duration-300 transform hover:scale-90 active:scale-75
                shadow-lg border-2 border-white/30
                ${noClickCount === 0 ? 'px-6 py-3 text-base bg-gradient-to-r from-blue-400 to-blue-500 hover:from-blue-500 hover:to-blue-600' : ''}
                ${noClickCount >= 1 && noClickCount <= 2 ? 'px-4 py-2 text-sm bg-gradient-to-r from-blue-500 to-blue-600' : ''}
                ${noClickCount >= 3 && noClickCount <= 5 ? 'px-3 py-1 text-xs bg-gradient-to-r from-blue-600 to-blue-700' : ''}
                ${noClickCount >= 6 && noClickCount <= 8 ? 'px-2 py-1 text-xs bg-gradient-to-r from-gray-400 to-gray-500' : ''}
                ${noClickCount >= 9 ? 'px-1 py-1 text-xs bg-gradient-to-r from-gray-500 to-gray-600' : ''}
              `}
              style={{
                textShadow: '0 1px 2px rgba(0,0,0,0.5)'
              }}
            >
              {getNoButtonText()}
            </button>
          </div>
          

        </div>
      </div>
    )
  }

  // 成功页面
  return (
    <div className="min-h-screen flex items-center justify-center background-bubbles relative overflow-hidden"
         style={{background: 'linear-gradient(135deg, var(--love-red), var(--candy-pink), var(--cream-yellow))'}}>
      
      {/* 满屏彩纸动画 */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute animate-bounce"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 2}s`,
              animationDuration: `${2 + Math.random() * 2}s`
            }}
          >
            {['🎉', '💖', '✨', '🌟', '💕'][Math.floor(Math.random() * 5)]}
          </div>
        ))}
      </div>

      <div className="bg-white/95 backdrop-blur-lg rounded-3xl shadow-2xl p-8 max-w-md w-full text-center space-y-8 transform transition-all duration-300 relative z-10">
        {/* 大庆祝动画 */}
        <div className="text-8xl mb-4 animate-bounce">
          🎊
        </div>
        
        {/* 成功文字 */}
        <div className="space-y-6">
          <h1 className="text-3xl font-bold handwritten animate-pulse leading-relaxed" 
              style={{color: 'var(--love-red)', textShadow: '0 0 10px var(--love-red)'}}>
            !!!喜欢你!!!<br/>
            ( &gt;ω&lt; )♡°
          </h1>
          
          {/* 可爱的和好小狗组合 */}
          <div className="flex justify-center items-center space-x-4 my-6">
            <div className="w-24 h-24 flex items-center justify-center">
              <img
                src="/forgave.jpg"
                alt="和好啦"
                className="max-w-full max-h-full object-contain animate-pulse rounded-lg"
              />
            </div>
            <div className="text-6xl heart-beat">💕</div>
          </div>
          
          <p className="text-xl text-gray-700 font-medium">
            耶！我们和好啦！ 💖
          </p>
          <p className="text-lg text-gray-600 handwritten leading-relaxed">
            谢谢你原谅我，<br/>我会更珍惜你的 🥰
          </p>
        </div>
      </div>
    </div>
  )
} 