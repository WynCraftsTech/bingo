import { useState } from 'react';
import { RotateCcw, Play, X } from 'lucide-react';

export default function App() {
  const [calledNumbers, setCalledNumbers] = useState<number[]>([]);
  const [currentNumber, setCurrentNumber] = useState<number | null>(null);
  const [totalCalls, setTotalCalls] = useState(0);
  const [showHistoryModal, setShowHistoryModal] = useState(false);

  const playSound = () => {
    const audio = new Audio('/level-up-05-326133.mp3');
    audio.volume = 0.7;
    audio.play().catch(error => {
      console.log('Audio playback failed:', error);
    });
  };

  const announceNumber = (number: number) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(`${getLetter(number)}-${number}`);
      utterance.rate = 0.7; // Slower for more natural sound
      utterance.pitch = 0.9; // Slightly lower pitch
      utterance.volume = 0.9;
      
      // Enhanced voice selection for more natural sound
      const voices = speechSynthesis.getVoices();
      const preferredVoice = voices.find(voice => 
        voice.name.includes('Google') && voice.name.includes('English') ||
        voice.name.includes('Microsoft') && voice.name.includes('English') ||
        voice.name.includes('Samantha') || // macOS natural voice
        voice.name.includes('Daniel') || // macOS natural voice
        voice.name.includes('Karen') || // Windows natural voice
        voice.name.includes('Hazel') // Windows natural voice
      ) || voices.find(voice => voice.lang.startsWith('en-US')) || voices[0];
      
      if (preferredVoice) {
        utterance.voice = preferredVoice;
      }
      
      speechSynthesis.speak(utterance);
    }
  };

  const allNumbers = Array.from({ length: 75 }, (_, i) => i + 1);
  const remainingNumbers = allNumbers.filter(n => !calledNumbers.includes(n));

  const getLetter = (num: number) => {
    if (num <= 15) return 'N';
    if (num <= 30) return 'E';
    if (num <= 45) return 'P';
    if (num <= 60) return 'H';
    return 'Y';
  };

  const getBallColor = (num: number) => {
    if (num <= 15) return 'from-pink-500 to-pink-700';
    if (num <= 30) return 'from-green-500 to-blue-700';
    if (num <= 45) return 'from-blue-300 to-blue-400';
    if (num <= 60) return 'from-yellow-500 to-yellow-700';
    return 'from-orange-400 to-orange-600';
  };

  const callNextNumber = () => {
    if (remainingNumbers.length === 0) return;

    const randomIndex = Math.floor(Math.random() * remainingNumbers.length);
    const newNumber = remainingNumbers[randomIndex];

    // Play sound effect when ball rolls
    playSound();
    
    // Announce the number
    announceNumber(newNumber);

    setCurrentNumber(newNumber);
    setCalledNumbers(prev => [...prev, newNumber]);
    setTotalCalls(prev => prev + 1);
  };

  const resetBoard = () => {
    setCalledNumbers([]);
    setCurrentNumber(null);
    setTotalCalls(0);
    setShowHistoryModal(false);
  };

  const renderNumberGrid = () => {
    const rows = [
      { letter: 'N', numbers: Array.from({ length: 15 }, (_, i) => i + 1) },
      { letter: 'E', numbers: Array.from({ length: 15 }, (_, i) => i + 16) },
      { letter: 'P', numbers: Array.from({ length: 15 }, (_, i) => i + 31) },
      { letter: 'H', numbers: Array.from({ length: 15 }, (_, i) => i + 46) },
      { letter: 'Y', numbers: Array.from({ length: 15 }, (_, i) => i + 61) },
    ];

    return (
      <div className="flex-1">
        {rows.map(row => (
          <div key={row.letter} className="flex items-center mb-2">
            <div
              className="w-24 h-20 flex items-center justify-center text-5xl font-bold mr-3 bg-gradient-to-br from-cyan-500 to-cyan-600 rounded-lg shadow-lg text-white"
            >
              {row.letter}
            </div>
            <div className="flex gap-2 flex-1">
              {row.numbers.map(num => (
                <div
                  key={num}
                  className={`flex-1 h-20 flex items-center justify-center text-3xl font-bold rounded-lg transition-all duration-300 shadow-md ${
                    num === currentNumber
                      ? 'bg-gradient-to-br from-cyan-400 to-cyan-600 text-white scale-105 shadow-xl animate-pulse'
                      : calledNumbers.includes(num)
                      ? 'bg-gradient-to-br from-cyan-400 to-cyan-600 text-white scale-105 shadow-xl'
                      : 'bg-gray-800 text-gray-500 hover:bg-gray-750'
                  }`}
                >
                  {num}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white" >
      <div className="bg-gradient-to-r from-cyan-500 via-blue-500 to-cyan-500 h-3 shadow-lg"></div>

      <div className="flex h-screen">
        <div className="w-72 bg-gradient-to-b from-black to-gray-900 p-6 flex flex-col items-center shadow-2xl border-r border-gray-800 justify-between">

          <div className="w-full">
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-6 text-center mb-6 shadow-xl border border-gray-700">
              <div className="text-7xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                {totalCalls}
              </div>
              <div className="text-sm text-gray-400 mt-3 font-semibold tracking-wider">TOTAL CALLS</div>
            </div>
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-6 text-center shadow-xl border border-gray-700">
              <div className="text-5xl font-bold text-cyan-400">
                {calledNumbers.length > 1 ? `${getLetter(calledNumbers[calledNumbers.length - 2])}-${calledNumbers[calledNumbers.length - 2]}` : '—'}
              </div>
              <div className="text-sm text-gray-400 mt-3 font-semibold tracking-wider">PREVIOUS CALL</div>
            </div>
          </div>

          <div className="w-full">
            <div className="bg-white rounded-xl overflow-hidden shadow-2xl transform hover:scale-105 transition-transform">
              <div className="bg-gradient-to-r from-cyan-500 to-blue-600 flex">
                {['N', 'E', 'P', 'H', 'Y'].map(letter => (
                  <div key={letter} className="flex-1 text-center py-3 text-white font-bold text-xl">
                    {letter}
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-5 gap-1 bg-gray-200 p-2">
                {Array.from({ length: 25 }, (_, i) => (
                  <div
                    key={i}
                    className="bg-white aspect-square flex items-center justify-center text-black text-sm font-bold rounded shadow"
                  >
                    {i === 12 ? (
                      <div className="text-center text-[9px] leading-tight font-bold text-cyan-600">FREE<br/>SPACE</div>
                    ) : ''}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="w-full space-y-4">
            <button
              onClick={callNextNumber}
              disabled={remainingNumbers.length === 0}
              className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold py-5 px-6 rounded-xl hover:from-cyan-600 hover:to-blue-700 transition-all shadow-xl disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105 flex items-center justify-center gap-3 text-lg"
            >
              <Play size={24} />
              CALL NUMBER
            </button>

            <button
              onClick={resetBoard}
              className="w-full bg-gradient-to-r from-red-500 to-pink-600 text-white font-bold py-5 px-6 rounded-xl hover:from-red-600 hover:to-pink-700 transition-all shadow-xl transform hover:scale-105 flex items-center justify-center gap-3 text-lg"
            >
              <RotateCcw size={24} />
              RESET BOARD
            </button>

            <div className="w-full">
              <div className="bg-gray-800 rounded-full h-3 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-cyan-500 to-blue-600 h-full transition-all duration-500"
                  style={{ width: `${(calledNumbers.length / 75) * 100}%` }}
                ></div>
              </div>
              <div className="text-center text-sm text-gray-400 mt-2 font-semibold">
                {calledNumbers.length} / 75 Numbers
              </div>
            </div>
          </div>
        </div>

        <div className="flex-1 p-8 flex flex-col">
          {renderNumberGrid()}

          <div className="mt-8 flex items-start justify-between gap-8">
            <div className="flex items-center">
              <div className="relative">
                <div className={`absolute -inset-4 bg-gradient-to-r ${currentNumber ? getBallColor(currentNumber) : 'from-gray-500 to-gray-700'} rounded-full blur-2xl opacity-30`}></div>
                <div className={`relative w-56 h-56 rounded-full bg-gradient-to-br ${currentNumber ? getBallColor(currentNumber) : 'from-gray-500 to-gray-700'} flex items-center justify-center shadow-2xl`}>
                  <div className="w-48 h-48 rounded-full bg-white flex flex-col items-center justify-center shadow-inner">
                    {currentNumber ? (
                      <>
                        <div className="text-5xl font-bold text-gray-800">
                          {getLetter(currentNumber)}
                        </div>
                        <div className="text-7xl font-bold bg-gradient-to-br from-gray-800 to-gray-900 bg-clip-text text-transparent">
                          {currentNumber}
                        </div>
                      </>
                    ) : (
                      <div className="text-2xl font-bold text-gray-400">Ready</div>
                    )}
                  </div>
                </div>
              </div>
              <div className="ml-8">
                <div className="text-3xl font-bold text-gray-300 tracking-wider">
                  CURRENT CALL
                </div>
                {remainingNumbers.length === 0 && currentNumber && (
                  <div className="text-2xl font-bold text-cyan-400 mt-2 animate-pulse">
                    All Numbers Called!
                  </div>
                )}
              </div>
            </div>

            <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-6 border border-gray-700 shadow-xl min-w-[500px]">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-gray-300">
                  PREVIOUS {Math.min(5, calledNumbers.length - 1)} CALLS
                </h3>
                {calledNumbers.length > 6 && (
                  <button
                    onClick={() => setShowHistoryModal(true)}
                    className="text-cyan-400 hover:text-cyan-300 text-sm font-semibold transition-colors"
                  >
                    SHOW ALL HISTORY
                  </button>
                )}
              </div>
              <div className="flex gap-4 flex-wrap">
                {calledNumbers.length === 0 ? (
                  <div className="text-gray-500 text-center w-full py-4">No calls yet</div>
                ) : (
                  [...calledNumbers]
                    .reverse()
                    .slice(currentNumber ? 1 : 0, 6)
                    .map((num, index) => (
                      <div key={index} className="relative">
                        <div className={`w-28 h-28 rounded-full bg-gradient-to-br ${getBallColor(num)} flex items-center justify-center shadow-xl`}>
                          <div className="w-24 h-24 rounded-full bg-white flex flex-col items-center justify-center shadow-inner">
                            <div className="text-2xl font-bold text-gray-800">
                              {getLetter(num)}
                            </div>
                            <div className="text-4xl font-bold bg-gradient-to-br from-gray-800 to-gray-900 bg-clip-text text-transparent">
                              {num}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* History Modal */}
      {showHistoryModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl border border-gray-700 shadow-2xl max-w-4xl w-full max-h-[80vh] overflow-hidden">
            <div className="flex items-center justify-between p-6 border-b border-gray-700">
              <h2 className="text-2xl font-bold text-gray-300">
                Complete Call History ({calledNumbers.length} calls)
              </h2>
              <button
                onClick={() => setShowHistoryModal(false)}
                className="text-gray-400 hover:text-white transition-colors p-2 hover:bg-gray-700 rounded-lg"
              >
                <X size={24} />
              </button>
            </div>
            <div className="p-6 overflow-y-auto max-h-[60vh]">
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
                {calledNumbers.length === 0 ? (
                  <div className="col-span-full text-gray-500 text-center py-8">No calls yet</div>
                ) : (
                  [...calledNumbers]
                    .reverse()
                    .map((num, index) => (
                      <div key={index} className="relative">
                        <div className={`w-20 h-20 rounded-full bg-gradient-to-br ${getBallColor(num)} flex items-center justify-center shadow-xl`}>
                          <div className="w-16 h-16 rounded-full bg-white flex flex-col items-center justify-center shadow-inner">
                            <div className="text-lg font-bold text-gray-800">
                              {getLetter(num)}
                            </div>
                            <div className="text-2xl font-bold bg-gradient-to-br from-gray-800 to-gray-900 bg-clip-text text-transparent">
                              {num}
                            </div>
                          </div>
                        </div>
                        {/* <div className="text-center mt-2 text-xs text-gray-400">
                          #{calledNumbers.length - index}
                        </div> */}
                      </div>
                    ))
                )}
              </div>
            </div>
            <div className="p-6 border-t border-gray-700 bg-gray-900 bg-opacity-50">
              <div className="flex justify-between items-center text-sm text-gray-400">
                <span>Total calls: {calledNumbers.length}</span>
                <span>Remaining: {75 - calledNumbers.length}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
    
  );
}
