import React, { useState, useEffect, useRef } from 'react';
import { Bot, X, Send } from 'lucide-react';

const ChatWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "🙏 Hi! I'm your church assistant. Ask me about Sunday service, prayer times, pastors, contact info, or social media.",
      sender: 'bot'
    }
  ]);
  const [inputText, setInputText] = useState('');
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const getBotReply = (question: string) => {
    const q = question.toLowerCase();

    if (q.includes("sunday") || q.includes("service") || q.includes("worship")) {
      return `⛪ **Sunday Services**:
- தெய்வீக ஆராதனை: 7:00 AM - 9:00 AM
- திருவிருந்து ஆராதனை: 1st Sunday of each month
- வாலிபர் கூடுகை: 10:00 AM - 11:00 AM
- சிறுவர் கூடுகை: 11:00 AM - 12:00 PM
- திறப்பின்வாசல் ஜெபக்கூடுகை: 7:00 PM - 8:00 PM
- வாக்குத்தத்த ஆராதனை: 5:00 AM - 6:00 AM`;
    }

    if (q.includes("friday") || q.includes("fasting") || q.includes("ஆயத்த")) {
      return `📅 **Friday Gatherings**:
- உபவாச கூடுகை (Fasting Prayer): 11:00 AM - 1:00 PM
- ஆயத்த கூடுகை: 7:00 PM - 9:00 PM`;
    }

    if (q.includes("wednesday") || q.includes("walk")) {
      return "🚶‍♂️ **Prayer Walk**: Wednesday 6:00 PM - 7:00 PM";
    }

    if (q.includes("daily") || q.includes("morning prayer")) {
      return "🌅 **Daily Early Morning Prayer**: 5:00 AM - 6:00 AM";
    }

    if (q.includes("bible") || q.includes("வேதபாடம்")) {
      return "📖 **Bible Study**: 2nd & 4th week of the month";
    }

    if (q.includes("oil") || q.includes("anointing")) {
      return "🛢 **Anointing Family Prayer**: 1st day of each month, 7:00 PM - 8:00 PM";
    }

    if (
      q.includes("contact") || 
      q.includes("phone") || 
      q.includes("call") || 
      q.includes("7200204977") || 
      q.includes("9965296436")
    ) {
      return "📞 **Prayer Help**: 99652 96436 / 72002 04977\n📍 Location: அருள்நகர் கார்டன், கண்ணப்ப நகர்";
    }

    if (q.includes("pastor") || q.includes("leader") || q.includes("director")) {
      return `👤 **Leadership**:
- ஸ்தாபகர் (Late): Rev.G. மனுவேல் தங்கராஜ், B.Sc., B.Ed., B.Th.
- இயக்குனர்: T. லில்லி தங்கராஜ்
- உதவி இயக்குனர்: பாஸ்டர் M. வில்சன் கென்னத்ராஜ், B.Ms.
- சபை போதகர்: பாஸ்டர் D. டேனியல்`;
    }

    if (q.includes("youtube") || q.includes("instagram") || q.includes("social")) {
      return "📱 Follow us online: YouTube ▶ https://www.youtube.com/@JEM_SmyrnaChurch | Instagram 📸 https://www.instagram.com/jem_smyrnachurch/?igsh=eWlvNzFwdXozb";
    }

    return "🙏 I can help with service times, pastors, prayer schedules, contact details, or social media. Try asking: 'Sunday service time', 'Friday fasting prayer', or 'YouTube link'.";
  };

  const handleSendMessage = () => {
    if (!inputText.trim()) return;

    const userMessage = { id: Date.now(), text: inputText, sender: 'user' };
    setMessages(prev => [...prev, userMessage]);

    setTimeout(() => {
      const botMessage = {
        id: Date.now() + 1,
        text: getBotReply(inputText),
        sender: 'bot'
      };
      setMessages(prev => [...prev, botMessage]);
    }, 500);

    setInputText('');
  };

  return (
    <>
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 bg-blue-600 text-white p-4 rounded-full shadow-lg"
        >
          <Bot className="h-6 w-6" />
        </button>
      )}

      {isOpen && (
        <div className="fixed bottom-6 right-6 w-80 h-96 bg-white rounded-lg shadow-xl border flex flex-col">
          <div className="bg-blue-600 text-white p-4 rounded-t-lg flex justify-between items-center">
            <h3 className="font-semibold">Church Info</h3>
            <button onClick={() => setIsOpen(false)}>
              <X />
            </button>
          </div>

          <div className="flex-1 p-4 overflow-y-auto space-y-3">
            {messages.map((m) => (
              <div key={m.id} className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`px-3 py-2 rounded-lg text-sm whitespace-pre-line ${
                    m.sender === 'user'
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-800'
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          <div className="p-4 border-t flex space-x-2">
            <input
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="Ask about service, contact..."
              className="flex-1 px-3 py-2 border rounded-md"
            />
            <button onClick={handleSendMessage} className="bg-blue-600 text-white p-2 rounded-md">
              <Send className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default ChatWidget;
