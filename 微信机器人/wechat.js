`wechat.js`（主代码）

    ```javascript
    // 微信机器人代码 - 直接复制全部
    const axios = require('axios');

    module.exports = async (req, res) => {
      if (req.method !== 'POST') return res.status(405).json({error: '只接受POST'});

      try {
        const data = req.body;

        if (data.type === 'message') {
          const userMsg = data.data.content;
          const userId = data.data.uid;

          // 调用AI
          const aiReply = await axios.post(
            'https://api.deepseek.com/v1/chat/completions',
            {
              model: 'deepseek-chat',
              messages: [
                {role: 'system', content: '你是中文助手'},
                {role: 'user', content: userMsg}
              ],
              max_tokens: 500
            },
            {
              headers: {
                'Authorization': 'Bearer sk-c9cfe290538748acb38e88dff49edf90',
                'Content-Type': 'application/json'
              }
            }
          ).then(res => res.data.choices[0].message.content)
           .catch(() => 'AI暂时无法回答');

          // 发回微信
          await axios.post(
            'https://wxpusher.zjiecode.com/api/send/message',
            {
              appToken: 'AT_nMHVkwHPK5dI2iXgCmMc5cVUFY8Kmomj',
              content: aiReply,
              contentType: 1,
              uids: [userId]
            }
          );
        }

        res.status(200).json({code: 0});
      } catch (e) {
        res.status(500).json({error: '出错'});
      }
    };
    ```