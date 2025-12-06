import { useState } from 'react'
import './App.css'
import { calculateFullFortune } from './utils/fortuneCalculator'

function App() {
  const currentYear = new Date().getFullYear()
  const [name, setName] = useState('')
  const [birthYear, setBirthYear] = useState(currentYear - 30)
  const [birthMonth, setBirthMonth] = useState(1)
  const [birthDay, setBirthDay] = useState(1)
  const [birthHour, setBirthHour] = useState(12)
  const [fortuneType, setFortuneType] = useState('today')
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)

  // 년도 배열 생성 (1900년 ~ 현재년도)
  const years = Array.from({ length: currentYear - 1899 }, (_, i) => currentYear - i)
  
  // 월 배열
  const months = Array.from({ length: 12 }, (_, i) => i + 1)
  
  // 일 배열 (월에 따라 달라짐)
  const getDaysInMonth = (year, month) => {
    return new Date(year, month, 0).getDate()
  }
  const days = Array.from({ length: getDaysInMonth(birthYear, birthMonth) }, (_, i) => i + 1)
  
  // 시간 배열 (0-23시)
  const hours = Array.from({ length: 24 }, (_, i) => i)

  const handleSubmit = (e) => {
    e.preventDefault()
    setLoading(true)
    
    // 날짜 문자열 생성
    const dateString = `${birthYear}-${String(birthMonth).padStart(2, '0')}-${String(birthDay).padStart(2, '0')}`
    
    // 운세 계산 시뮬레이션 (로딩 효과)
    setTimeout(() => {
      const fortuneData = calculateFullFortune(dateString, fortuneType, birthHour)
      setResult({
        type: fortuneType,
        name: name || '귀하',
        birthInfo: {
          year: birthYear,
          month: birthMonth,
          day: birthDay,
          hour: birthHour
        },
        ...fortuneData
      })
      setLoading(false)
    }, 800)
  }

  // 월이 변경되면 일자 조정
  const handleMonthChange = (e) => {
    const newMonth = parseInt(e.target.value)
    setBirthMonth(newMonth)
    const maxDay = getDaysInMonth(birthYear, newMonth)
    if (birthDay > maxDay) {
      setBirthDay(maxDay)
    }
  }

  // 년도가 변경되면 일자 조정 (윤년 고려)
  const handleYearChange = (e) => {
    const newYear = parseInt(e.target.value)
    setBirthYear(newYear)
    const maxDay = getDaysInMonth(newYear, birthMonth)
    if (birthDay > maxDay) {
      setBirthDay(maxDay)
    }
  }

  return (
    <div className="app">
      <header className="header">
        <h1 className="title">✨ 운세 프로그램 ✨</h1>
        <p className="subtitle">당신의 운명을 알아보세요</p>
      </header>

      <main className="main-content">
        <div className="container">
          <section className="input-section">
            <form onSubmit={handleSubmit} className="fortune-form">
              <div className="form-group">
                <label htmlFor="name">이름 (선택사항)</label>
                <input
                  type="text"
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="이름을 입력하세요"
                  className="input-field"
                />
              </div>

              <div className="form-group">
                <label>생년월일</label>
                <div className="date-inputs">
                  <select
                    id="birthYear"
                    value={birthYear}
                    onChange={handleYearChange}
                    className="input-field date-select"
                    required
                  >
                    {years.map(year => (
                      <option key={year} value={year}>{year}년</option>
                    ))}
                  </select>
                  <select
                    id="birthMonth"
                    value={birthMonth}
                    onChange={handleMonthChange}
                    className="input-field date-select"
                    required
                  >
                    {months.map(month => (
                      <option key={month} value={month}>{month}월</option>
                    ))}
                  </select>
                  <select
                    id="birthDay"
                    value={birthDay}
                    onChange={(e) => setBirthDay(parseInt(e.target.value))}
                    className="input-field date-select"
                    required
                  >
                    {days.map(day => (
                      <option key={day} value={day}>{day}일</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="birthHour">태어난 시간 (일시)</label>
                <select
                  id="birthHour"
                  value={birthHour}
                  onChange={(e) => setBirthHour(parseInt(e.target.value))}
                  className="input-field"
                  required
                >
                  {hours.map(hour => {
                    const hour12 = hour === 0 ? 12 : hour > 12 ? hour - 12 : hour
                    const ampm = hour < 12 ? '오전' : '오후'
                    const hourName = hour === 0 ? '자시(子)' : 
                                   hour === 1 ? '축시(丑)' :
                                   hour === 3 ? '인시(寅)' :
                                   hour === 5 ? '묘시(卯)' :
                                   hour === 7 ? '진시(辰)' :
                                   hour === 9 ? '사시(巳)' :
                                   hour === 11 ? '오시(午)' :
                                   hour === 13 ? '미시(未)' :
                                   hour === 15 ? '신시(申)' :
                                   hour === 17 ? '유시(酉)' :
                                   hour === 19 ? '술시(戌)' :
                                   hour === 21 ? '해시(亥)' : ''
                    return (
                      <option key={hour} value={hour}>
                        {hour}시 ({hourName || `${ampm} ${hour12}시`})
                      </option>
                    )
                  })}
                </select>
                <p className="input-hint">정확한 시간을 모르면 대략적인 시간을 선택하세요</p>
              </div>

              <div className="form-group">
                <label htmlFor="fortuneType">운세 종류</label>
                <select
                  id="fortuneType"
                  value={fortuneType}
                  onChange={(e) => setFortuneType(e.target.value)}
                  className="input-field"
                >
                  <option value="today">오늘의 운세</option>
                  <option value="week">주간 운세</option>
                  <option value="month">월간 운세</option>
                  <option value="year">연간 운세</option>
                </select>
              </div>

              <button type="submit" className="submit-button">
                운세 보기 🔮
              </button>
            </form>
          </section>

          {loading && (
            <section className="result-section">
              <div className="result-card loading-card">
                <div className="loading-spinner">🔮</div>
                <p className="loading-text">운세를 계산하고 있습니다...</p>
              </div>
            </section>
          )}

          {result && !loading && (
            <section className="result-section">
              <div className="result-card">
                <div className="result-header">
                  <h2 className="result-title">
                    {result.name}님의 {result.type === 'today' ? '오늘의' : 
                     result.type === 'week' ? '주간' : 
                     result.type === 'month' ? '월간' : '연간'} 운세
                  </h2>
                  {result.ganji && (
                    <div className="ganji-info">
                      <h3 className="ganji-section-title">📜 사주팔자</h3>
                      <div className="ganji-grid">
                        <div className="ganji-item">
                          <span className="ganji-label">연주 (年柱):</span>
                          <span className="ganji-value">
                            {result.ganji.yearGan}{result.ganji.yearJi}년
                          </span>
                          <span className="ganji-ohaeng">({result.ganji.ohaeng}행)</span>
                        </div>
                        {result.ganji.monthGan && result.ganji.monthJi && (
                          <div className="ganji-item">
                            <span className="ganji-label">월주 (月柱):</span>
                            <span className="ganji-value">
                              {result.ganji.monthGan}{result.ganji.monthJi}월
                            </span>
                            <span className="ganji-ohaeng">({result.ganji.monthOhaeng}행)</span>
                          </div>
                        )}
                        {result.ganji.dayGan && result.ganji.dayJi && (
                          <div className="ganji-item">
                            <span className="ganji-label">일주 (日柱):</span>
                            <span className="ganji-value">
                              {result.ganji.dayGan}{result.ganji.dayJi}일
                            </span>
                            <span className="ganji-ohaeng">({result.ganji.dayOhaeng}행)</span>
                          </div>
                        )}
                        {result.ganji.hourGan && result.ganji.hourJi && (
                          <div className="ganji-item">
                            <span className="ganji-label">시주 (時柱):</span>
                            <span className="ganji-value">
                              {result.ganji.hourGan}{result.ganji.hourJi}시
                            </span>
                            <span className="ganji-ohaeng">({result.ganji.hourOhaeng}행)</span>
                          </div>
                        )}
                      </div>
                      {result.birthInfo && (
                        <div className="birth-info">
                          <span className="birth-label">생년월일시:</span>
                          <span className="birth-value">
                            {result.birthInfo.year}년 {result.birthInfo.month}월 {result.birthInfo.day}일 {result.birthInfo.hour}시
                          </span>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                <div className="overall-fortune">
                  <div className="overall-score" style={{ color: result.overallColor }}>
                    <span className="overall-emoji">{result.overallEmoji}</span>
                    <span className="overall-label">{result.overallLabel}</span>
                    <span className="overall-percentage">{result.overallScore}점</span>
                  </div>
                  <div className="score-bar">
                    <div 
                      className="score-fill" 
                      style={{ 
                        width: `${result.overallScore}%`,
                        backgroundColor: result.overallColor
                      }}
                    ></div>
                  </div>
                  
                  {result.overallSummary && (
                    <div className="overall-summary">
                      <h4 className="summary-title">📊 전체 운세 요약</h4>
                      <p className="summary-text">{result.overallSummary}</p>
                    </div>
                  )}
                  
                  {result.ohaengAnalysis && (
                    <div className="ohaeng-analysis" style={{ borderLeftColor: result.ohaengAnalysis.color }}>
                      <h4 className="analysis-title">⚖️ 오행 분석</h4>
                      <div className="analysis-content">
                        <div className="analysis-relationship" style={{ color: result.ohaengAnalysis.color }}>
                          <strong>{result.ohaengAnalysis.relationship}</strong>
                        </div>
                        <p className="analysis-meaning">{result.ohaengAnalysis.meaning}</p>
                        <div className="analysis-detail">
                          <span>연주: {result.ohaengAnalysis.yearOhaeng}행</span>
                          <span>시주: {result.ohaengAnalysis.hourOhaeng}행</span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <div className="fortune-categories">
                  {result.fortunes.map((fortune, index) => (
                    <div key={index} className="fortune-item">
                      <div className="fortune-item-header">
                        <span className="fortune-category">{fortune.category}</span>
                        <div className="fortune-badge" style={{ color: fortune.color }}>
                          <span className="fortune-emoji">{fortune.emoji}</span>
                          <span className="fortune-label">{fortune.label}</span>
                          <span className="fortune-score">{fortune.score}점</span>
                        </div>
                      </div>
                      <div className="fortune-item-bar">
                        <div 
                          className="fortune-item-fill" 
                          style={{ 
                            width: `${fortune.score}%`,
                            backgroundColor: fortune.color
                          }}
                        ></div>
                      </div>
                      
                      <div className="fortune-content">
                        <p className="fortune-message">{fortune.message}</p>
                        
                        {fortune.detail && (
                          <div className="fortune-detail">
                            <h4 className="detail-title">📋 상세 설명</h4>
                            <p className="detail-text">{fortune.detail}</p>
                          </div>
                        )}
                        
                        {fortune.advice && (
                          <div className="fortune-advice">
                            <h4 className="advice-title">💡 조언</h4>
                            <p className="advice-text">{fortune.advice}</p>
                          </div>
                        )}
                        
                        {fortune.lucky && (
                          <div className="fortune-lucky">
                            <h4 className="lucky-title">🍀 행운 정보</h4>
                            <div className="lucky-items">
                              {fortune.lucky.time && (
                                <div className="lucky-item">
                                  <span className="lucky-label">⏰ 행운 시간:</span>
                                  <span className="lucky-value">{fortune.lucky.time}</span>
                                </div>
                              )}
                              {fortune.lucky.color && (
                                <div className="lucky-item">
                                  <span className="lucky-label">🎨 행운 색상:</span>
                                  <span className="lucky-value">{fortune.lucky.color}</span>
                                </div>
                              )}
                              {fortune.lucky.number && (
                                <div className="lucky-item">
                                  <span className="lucky-label">🔢 행운 숫자:</span>
                                  <span className="lucky-value">{fortune.lucky.number.join(', ')}</span>
                                </div>
                              )}
                              {fortune.lucky.direction && (
                                <div className="lucky-item">
                                  <span className="lucky-label">🧭 행운 방향:</span>
                                  <span className="lucky-value">{fortune.lucky.direction}</span>
                                </div>
                              )}
                            </div>
                          </div>
                        )}
                        
                        {fortune.warning && (
                          <div className="fortune-warning">
                            <h4 className="warning-title">⚠️ 주의사항</h4>
                            <p className="warning-text">{fortune.warning}</p>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="result-footer">
                  <p className="disclaimer">※ 이 운세는 재미로만 즐겨주세요. 실제 운명은 자신의 노력으로 만들어갑니다.</p>
                </div>
              </div>
            </section>
          )}
        </div>
      </main>

      <footer className="footer">
        <p>© 2024 운세 프로그램. 재미로만 즐겨주세요.</p>
      </footer>
    </div>
  )
}

export default App

