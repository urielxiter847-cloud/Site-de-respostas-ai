const API_KEY = "qual é a capital da franc"; // <-- Substitua por sua chave da França I

async function sendMessage() {
  const input = document.getElementById('user-input');
    const chatBox = document.getElementById('chat-box');

      const userText = input.value.trim();
        if (!userText) return;

          // Exibe a mensagem do usuário
            const userMsg = document.createElement('div');
              userMsg.classList.add('message', 'user-message');
                userMsg.textContent = userText;
                  chatBox.appendChild(userMsg);

                    // Mensagem temporária da IA
                      const aiMsg = document.createElement('div');
                        aiMsg.classList.add('message', 'ai-message');
                          aiMsg.textContent = "Pensando...";
                            chatBox.appendChild(aiMsg);
                              chatBox.scrollTop = chatBox.scrollHeight;

                                // Envia para a API da OpenAI
                                  try {
                                      const response = await fetch("https://api.openai.com/v1/chat/completions", {
                                            method: "POST",
                                                  headers: {
                                                          "Content-Type": "application/json",
                                                                  "Authorization": `Bearer ${API_KEY}`
                                                                        },
                                                                              body: JSON.stringify({
                                                                                      model: "gpt-3.5-turbo",
                                                                                              messages: [
                                                                                                        { role: "system", content: "Você é um assistente de pesquisa." },
                                                                                                                  { role: "user", content: userText }
                                                                                                                          ]
                                                                                                                                })
                                                                                                                                    });

                                                                                                                                        const data = await response.json();

                                                                                                                                            if (data.choices && data.choices.length > 0) {
                                                                                                                                                  aiMsg.textContent = data.choices[0].message.content.trim();
                                                                                                                                                      } else {
                                                                                                                                                            aiMsg.textContent = "Desculpe, não consegui gerar uma resposta.";
                                                                                                                                                                }

                                                                                                                                                                  } catch (error) {
                                                                                                                                                                      console.error("Erro:", error);
                                                                                                                                                                          aiMsg.textContent = "Erro ao conectar com a IA.";
                                                                                                                                                                            }

                                                                                                                                                                              input.value = "";
                                                                                                                                                                                chatBox.scrollTop = chatBox.scrollHeight;
                                                                                                                                                                                }