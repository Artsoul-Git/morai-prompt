(function () {

  /* ---------- helpers ---------- */
  function H(t) {
    return '<header class="slide-header"><h2 class="slide-h2">' + t + '</h2></header>';
  }

  /* プロンプトブロック（コピーボタン付き） */
  function P(text) {
    return '<div class="s-prompt-wrap"><pre class="s-prompt-box">' + text +
      '</pre><button class="s-prompt-copy" onclick="copyPrompt(this)">コピー</button></div>';
  }

  /* コピー処理（グローバル公開） */
  window.copyPrompt = function (btn) {
    var box = btn.parentElement.querySelector('.s-prompt-box');
    if (!box) return;
    var txt = box.textContent;
    var orig = btn.textContent;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(function () {
        btn.textContent = '✓ コピー済み';
        setTimeout(function () { btn.textContent = orig; }, 1800);
      }).catch(function () { fallbackCopy(box, btn, orig); });
    } else {
      fallbackCopy(box, btn, orig);
    }
    function fallbackCopy(el, b, o) {
      var range = document.createRange();
      range.selectNodeContents(el);
      var sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
      try { document.execCommand('copy'); b.textContent = '✓ コピー済み'; setTimeout(function () { b.textContent = o; }, 1800); } catch (e) {}
    }
  };

  /* チャット行ヘルパー */
  function chatRow(side, avatar, text) {
    return '<div class="s-chat-row ' + side + '">' +
      '<div class="s-chat-avatar">' + avatar + '</div>' +
      '<div class="s-chat-bubble">' + text + '</div>' +
      '</div>';
  }

  /* ===================================================
     OPENING
     =================================================== */

  function slide01() {
    return '<section class="slide slide-cover" data-section="cover" data-title="タイトル" data-notes="本日はお集まりいただき、ありがとうございます。（少し間）今日は難しい話は一切ありません。コピペとおしゃべり、それだけでAIを使い倒す方法を一緒に体験していきましょう。最初から最後まで、スマホ一台でOKです。">' +
      '<div class="slide-cover-bar"><div class="slide-cover-tag">有限会社アートソウル ｜ AI導入支援事業</div>' +
      '<h1 class="slide-cover-title">もらったプロンプトを<br>使い倒そう！</h1></div>' +
      '<div class="slide-cover-body">' +
      '<p class="slide-cover-sub">〜コピペとおしゃべりだけで、仕事が変わる〜</p>' +
      '<div class="slide-cover-meta">2026.05 ｜ ひとやね AIふらっとラボ</div>' +
      '</div></section>';
  }

  function slide02() {
    return '<section class="slide slide-impact" data-section="cover" data-title="今日のメッセージ" data-notes="今日この場でひとつだけ持ち帰っていただきたいメッセージがあります。（少し間）コピペひとつで、仕事が変わる。大げさに聞こえるかもしれません。でも今日の終わりには、きっとそう実感していただけます。">' +
      '<div class="slide-content slide-content-center">' +
      '<div class="s-impact-tag">TODAY&#39;S MESSAGE</div>' +
      '<p class="s-impact-main">コピペひとつで、<br>仕事が変わる。</p>' +
      '</div></section>';
  }

  function slide03() {
    return '<section class="slide" data-section="cover" data-title="こんな経験ありませんか？" data-notes="正直に手を挙げてみてください。プロンプトをもらったけど使い方がわからなくて放置している方。（少し間）ChatGPTに登録はしたけど、何を入力すればいいかわからない方。（少し間）こんな経験がある方、今日は安心してください。全部解決して帰っていただきます。">' +
      H('こんな経験、ありませんか？') +
      '<div class="slide-content">' +
      '<div class="s-point-list">' +
      '<div class="s-point-row"><div class="s-point-badge">1</div><div class="s-point-content"><div class="s-point-title">プロンプトをもらったけど、使い方がわからなくて放置している</div></div></div>' +
      '<div class="s-point-row"><div class="s-point-badge">2</div><div class="s-point-content"><div class="s-point-title">ChatGPTに登録はしたけど、何を入力したらいいかわからない</div></div></div>' +
      '<div class="s-point-row"><div class="s-point-badge">3</div><div class="s-point-content"><div class="s-point-title">AIって結局、自分の仕事には関係ない気がする…</div></div></div>' +
      '</div>' +
      '<div class="s-callout" style="margin-top:.5cqw">今日、この3つ <strong>全部</strong> 解決して帰っていただきます。</div>' +
      '</div></section>';
  }

  function slide04() {
    return '<section class="slide" data-section="cover" data-title="今日の流れ" data-notes="今日は4つのパートで進めます。最初にAIって何かを怖くないかたちで知っていただいて、次にプロンプトの読み解き方を学んで、3番目に実際にコピペ体験、最後にあなたの業種に合わせた使い方をお持ち帰りいただきます。">' +
      H('今日の流れ（4ステップ）') +
      '<div class="slide-content"><div class="s-steps">' +
      '<div class="s-step-row"><div class="s-step-num">①</div><div class="s-step-text"><strong>AIって何？ 怖くない理由</strong> — まず「難しくない」を実感する</div></div>' +
      '<div class="s-step-row"><div class="s-step-num">②</div><div class="s-step-text"><strong>プロンプトを読み解く</strong> — 3要素を知るだけでスラスラわかる</div></div>' +
      '<div class="s-step-row"><div class="s-step-num">③</div><div class="s-step-text"><strong>実際にコピペ体験！</strong> — 3種類のワークで今日から使えるように</div></div>' +
      '<div class="s-step-row"><div class="s-step-num">④</div><div class="s-step-text"><strong>あなたの業種で使い倒す</strong> — 業種別のプロンプト例を持ち帰る</div></div>' +
      '</div></div></section>';
  }

  /* ===================================================
     自己紹介（2分）
     =================================================== */

  function slide05() {
    return '<section class="slide" data-section="intro" data-title="自己紹介①" data-notes="簡単に自己紹介させてください。上村桂右と申します。有限会社アートソウルという会社でAI導入支援をしています。難しいシステムを作るのではなく、今日みなさんにお伝えするような、コピペで使えるAI活用を中小企業に広める活動をしています。">' +
      H('まず、自己紹介を少しだけ') +
      '<div class="slide-content">' +
      '<div class="s-point-list">' +
      '<div class="s-point-row"><div class="s-point-badge" style="font-size:1.1cqw;padding:0 .4cqw">名前</div><div class="s-point-content"><div class="s-point-title">上村 桂右（うえむら けいすけ）</div><div class="s-point-desc">有限会社アートソウル ／ AI導入支援事業</div></div></div>' +
      '<div class="s-point-row"><div class="s-point-badge" style="font-size:1.1cqw;padding:0 .4cqw">仕事</div><div class="s-point-content"><div class="s-point-title">中小企業のAI活用を「むずかしくない方法で」広める</div><div class="s-point-desc">経営者・スタッフが自分でできるようになるまでサポート</div></div></div>' +
      '<div class="s-point-row"><div class="s-point-badge" style="font-size:1.1cqw;padding:0 .4cqw">今日</div><div class="s-point-content"><div class="s-point-title">「怖い→使えた！」に変わる瞬間を体験させます</div></div></div>' +
      '</div></div></section>';
  }

  function slide06() {
    return '<section class="slide" data-section="intro" data-title="自己紹介②" data-notes="これまでたくさんの経営者・スタッフの方々のAI活用をサポートしてきました。一番うれしいのは、最初は怖い怖いと言っていた方が、使えた！楽しい！に変わる瞬間です。今日は皆さんにも、その感覚を体験してもらえるよう準備してきました。">' +
      H('これまでにやってきたこと') +
      '<div class="slide-content"><ul class="s-list">' +
      '<li class="s-list-callout">「AIは難しい」→「自分でできる！」に変えたお客様、多数</li>' +
      '<li class="s-list-arrow">飲食・美容・建設・士業など業種問わず対応</li>' +
      '<li class="s-list-arrow">「コピペで使えるプロンプト」を配って活用までサポート</li>' +
      '<li class="s-list-arrow">今日のセミナーも「持ち帰れる何か」を必ず一つ渡します</li>' +
      '</ul></div></section>';
  }

  function slide07() {
    return '<section class="slide" data-section="intro" data-title="今日の約束" data-notes="今日は3つのことをお約束します。難しい言葉は一切使いません。間違えてもOKです。むしろ間違えた方が学べます。そしてわからないことは何でも聞いてください。リラックスして参加してください。">' +
      H('今日の約束 — リラックスして参加してください') +
      '<div class="slide-content"><div class="s-steps">' +
      '<div class="s-step-row"><div class="s-step-num">①</div><div class="s-step-text"><strong>難しい言葉は使いません</strong> — 「プロンプト」以外の専門用語は出てきません</div></div>' +
      '<div class="s-step-row"><div class="s-step-num">②</div><div class="s-step-text"><strong>間違えてもOK</strong> — AIは怒りません。むしろ試行錯誤が一番の近道</div></div>' +
      '<div class="s-step-row"><div class="s-step-num">③</div><div class="s-step-text"><strong>質問はいつでも</strong> — わからないことは声に出してください。同じ疑問の方が必ずいます</div></div>' +
      '</div>' +
      '<div class="s-callout" style="margin-top:.5cqw">スマホ・タブレットで実際に試しながら聞いてOKです！</div>' +
      '</div></section>';
  }

  /* ===================================================
     PART 01 — AIって、怖くなかった！
     =================================================== */

  function slide08() {
    return '<section class="slide slide-section" data-section="part1" data-title="PART 01" data-notes="">' +
      '<div class="slide-content"><div class="s-section-accent-bar"></div>' +
      '<div class="s-section-chapter">PART 01</div>' +
      '<h1 class="s-section-title">AIって、<br>怖くなかった！</h1>' +
      '<p class="s-section-lead">まず「難しくない」を実感しましょう</p>' +
      '</div></section>';
  }

  function slide09() {
    return '<section class="slide" data-section="part1" data-title="実はもう使ってる！" data-notes="みなさん、実はすでにAIを毎日使っています。Googleで検索したとき、スマホが次の文字を予測するとき、YouTubeがおすすめ動画を出すとき、これ全部AIです。怖い新技術じゃなくて、もう生活に溶け込んでいるんです。">' +
      H('実はもう、AIを使っていませんか？') +
      '<div class="slide-content"><div class="s-compare">' +
      '<div class="s-compare-col positive"><div class="s-compare-badge">あなたがよくやること</div>' +
      '<ul class="s-compare-items">' +
      '<li>Google・Yahoo! で検索する</li>' +
      '<li>スマホが次の言葉を予測してくれる</li>' +
      '<li>YouTubeがおすすめ動画を出す</li>' +
      '<li>メールの返信候補が自動で出る</li>' +
      '</ul></div>' +
      '<div class="s-compare-col positive"><div class="s-compare-badge">これ、全部AIです</div>' +
      '<ul class="s-compare-items">' +
      '<li>AI検索 / AI自動補完</li>' +
      '<li>AIテキスト予測</li>' +
      '<li>AIレコメンド</li>' +
      '<li>AI文章補助</li>' +
      '</ul></div>' +
      '</div>' +
      '<div class="s-callout">私たちは毎日、AIにお世話になっている。<strong>今日はもう一歩だけ進むだけです。</strong></div>' +
      '</div></section>';
  }

  function slide10() {
    return '<section class="slide" data-section="part1" data-title="AIは話せるアシスタント" data-notes="今日体験していただくのはチャット型AIです。LINEやメールを送るのと同じ感覚で、話しかけると返事が返ってくる。それだけです。専門知識も、難しい操作も一切不要です。">' +
      H('チャット型AIとは？ — 話しかけると返事が来る') +
      '<div class="slide-content">' +
      '<div class="s-chat">' +
      chatRow('user', '👤', 'メール文を書いてください') +
      chatRow('ai',   '🤖', 'もちろんです！どんな内容のメールですか？') +
      chatRow('user', '👤', '取引先へのお断りメール。丁寧な言い方で') +
      chatRow('ai',   '🤖', 'こちらはいかがでしょう？<br>「この度はお声がけいただきありがとうございました。誠に恐縮ではございますが…」') +
      '</div>' +
      '<div class="s-callout" style="margin-top:.8cqw">LINEを送る感覚で話しかけるだけ。<strong>これがプロンプト（お願いのお手紙）です。</strong></div>' +
      '</div></section>';
  }

  function slide11() {
    return '<section class="slide" data-section="part1" data-title="昔のPCと今のAI" data-notes="昔のパソコンは、正確なコマンドを打たないとエラーが出て怖かったですね。でも今のAIはまったく違います。ざっくりした言葉でも理解してくれる。失敗してもすぐやり直せる。これが一番大きな違いです。">' +
      H('昔のパソコンと、今のAI — 全然違います') +
      '<div class="slide-content"><div class="s-compare">' +
      '<div class="s-compare-col negative"><div class="s-compare-badge">昔のコンピューター</div>' +
      '<div class="s-compare-title">コマンド型</div>' +
      '<ul class="s-compare-items"><li>正確なコマンドが必須</li><li>一文字間違えるとエラー</li><li>緊張する・壊しそうで怖い</li></ul></div>' +
      '<div class="s-compare-col positive"><div class="s-compare-badge">今のチャット AI</div>' +
      '<div class="s-compare-title">対話型</div>' +
      '<ul class="s-compare-items"><li>普通の言葉でOK</li><li>多少曖昧でも理解してくれる</li><li>失敗してもリセットできる</li></ul></div>' +
      '</div></div></section>';
  }

  function slide12() {
    return '<section class="slide" data-section="part1" data-title="失敗してもOK！" data-notes="AIを使って失敗しても大丈夫です。3つの理由をお伝えします。まず、AIは絶対に怒りません。何度聞いても嫌な顔ひとつしません。次に、新しいチャットを開けばいつでも最初からやり直せます。そして、パソコンやデータは一切壊れません。安心して試してください。">' +
      H('失敗しても大丈夫！ 3つの理由') +
      '<div class="slide-content"><div class="s-steps">' +
      '<div class="s-step-row"><div class="s-step-num">①</div><div class="s-step-text"><strong>AIは絶対に怒らない</strong> — 何度間違えても、ニコニコ付き合ってくれます</div></div>' +
      '<div class="s-step-row"><div class="s-step-num">②</div><div class="s-step-text"><strong>いつでもやり直せる</strong> — 新しいチャットを開くだけでリセット完了</div></div>' +
      '<div class="s-step-row"><div class="s-step-num">③</div><div class="s-step-text"><strong>パソコンは絶対壊れない</strong> — AIに何を入力しても、機器・データへの影響はゼロ</div></div>' +
      '</div>' +
      '<div class="s-callout" style="margin-top:.8cqw">むしろ、<strong>試行錯誤できる人</strong>が一番早く上達します。</div>' +
      '</div></section>';
  }

  function slide13() {
    return '<section class="slide" data-section="part1" data-title="プロンプトって何？" data-notes="プロンプトという言葉が難しそうに聞こえますよね。でも意味はとてもシンプルです。AIへのお願いのメッセージ、それだけです。今日のランチを提案して、これもプロンプトです。メールを書いて、これもプロンプトです。普段しゃべっている言葉が、そのままプロンプトです。">' +
      H('「プロンプト」という言葉に騙されないで') +
      '<div class="slide-content"><div class="s-compare">' +
      '<div class="s-compare-col negative"><div class="s-compare-badge">あなたのイメージ（たぶん）</div>' +
      '<div class="s-compare-title">難しそうな専門用語</div>' +
      '<ul class="s-compare-items"><li>専門知識が必要そう</li><li>暗号みたい・呪文みたい</li><li>間違えたら動かなそう</li></ul></div>' +
      '<div class="s-compare-col positive"><div class="s-compare-badge">正解</div>' +
      '<div class="s-compare-title">AIへのお願いのメッセージ</div>' +
      '<ul class="s-compare-items"><li>「今日のランチを提案して」→ プロンプト</li><li>「メールを書いて」→ プロンプト</li><li>普段の言葉で書けばOK</li></ul></div>' +
      '</div></div></section>';
  }

  function slide14() {
    return '<section class="slide" data-section="part1" data-title="プロンプト＝お願いのお手紙" data-notes="イメージをひとつ作ってください。プロンプトはお願いのお手紙です。あなたがお手紙を送る、AIがそれを読む、返事が来る。この3ステップだけです。難しく考える必要は全くありません。">' +
      H('プロンプト＝AIへの「お願いのお手紙」') +
      '<div class="slide-content">' +
      '<div class="s-flow">' +
      '<div class="s-flow-step"><div class="s-flow-num">あなた</div><div class="s-flow-label">書く</div><div class="s-flow-desc">お願いのお手紙<br>（プロンプト）</div></div>' +
      '<div class="s-flow-step"><div class="s-flow-num">AI</div><div class="s-flow-label">読む</div><div class="s-flow-desc">内容を理解する</div></div>' +
      '<div class="s-flow-step"><div class="s-flow-num">返事</div><div class="s-flow-label">返ってくる</div><div class="s-flow-desc">文章・アイデア<br>が出力される</div></div>' +
      '</div>' +
      '<div class="s-callout" style="margin-top:1cqw">お手紙を送るだけ。それだけで仕事が変わります。</div>' +
      '</div></section>';
  }

  function slide15() {
    return '<section class="slide" data-section="part1" data-title="必要スキルはコピペだけ" data-notes="今日必要なスキルはたったこれだけです。コピーして、貼り付けて、Enterキーを押す。これだけでAIが動きます。キーボードが苦手な方もスマホのコピペで全く同じことができます。">' +
      H('今日必要なスキルは、たったこれだけ') +
      '<div class="slide-content"><div class="s-steps">' +
      '<div class="s-step-row"><div class="s-step-num">①</div><div class="s-step-text"><strong>コピー（Ctrl + C）</strong> — お手元のプロンプト資料をコピーする</div></div>' +
      '<div class="s-step-row"><div class="s-step-num">②</div><div class="s-step-text"><strong>貼り付け（Ctrl + V）</strong> — ChatGPTやGeminiのチャットボックスに貼り付ける</div></div>' +
      '<div class="s-step-row"><div class="s-step-num">③</div><div class="s-step-text"><strong>Enterキー</strong> — 送信！あとはAIが答えてくれます</div></div>' +
      '</div>' +
      '<ul class="s-list" style="margin-top:1cqw">' +
      '<li class="s-list-callout">スマホなら「長押し → コピー → 貼り付け」でOK！</li>' +
      '</ul>' +
      '</div></section>';
  }

  function slide16() {
    return '<section class="slide" data-section="part1" data-title="PART01 まとめ" data-notes="PART01のまとめです。みなさん既にAIを使っています。今日のAIは昔のパソコンと違って優しいです。失敗しても大丈夫。プロンプトはただのお願いのお手紙。必要スキルはコピペだけ。この5点を覚えておいてください。次のパートでは、もらったプロンプトの中身を読み解きます。">' +
      H('PART 01 まとめ') +
      '<div class="slide-content"><ul class="s-list">' +
      '<li class="s-list-callout">私たちはすでにAIを毎日使っている</li>' +
      '<li class="s-list-callout">今のAIは「優しい対話型」— 昔のコンピューターとは別物</li>' +
      '<li class="s-list-callout">失敗しても大丈夫。怒らないし、壊れない</li>' +
      '<li class="s-list-callout">プロンプト＝AIへのお願いのお手紙。普通の言葉でOK</li>' +
      '<li class="s-list-callout">必要スキルはコピペ（Ctrl+C / Ctrl+V）だけ</li>' +
      '</ul></div></section>';
  }

  /* ===================================================
     PART 02 — お手紙の中身を読み解こう
     =================================================== */

  function slide17() {
    return '<section class="slide slide-section" data-section="part2" data-title="PART 02" data-notes="">' +
      '<div class="slide-content"><div class="s-section-accent-bar"></div>' +
      '<div class="s-section-chapter">PART 02</div>' +
      '<h1 class="s-section-title">お手紙の中身を<br>読み解こう</h1>' +
      '<p class="s-section-lead">3つの部品を知るだけで全部わかります</p>' +
      '</div></section>';
  }

  function slide18() {
    return '<section class="slide" data-section="part2" data-title="もらったプロンプトを開くと…" data-notes="お手元のプロンプト資料を開いてみてください。一見すると長くて難しそうに見えますよね。でも安心してください。どんなに長いプロンプトでも、実は3つの部品しかありません。その3つを知るだけで、スラスラ読み解けるようになります。">' +
      H('もらったプロンプトを開いてみると…') +
      '<div class="slide-content">' +
      P('あなたはSNSマーケティングの専門家です。\n\n私は地方の小さなカフェを経営しています。\n客層は30〜50代の女性が中心です。\nInstagramのフォロワーを増やしたいと思っています。\n\nInstagram投稿文を3パターン作ってください。\n各200文字以内、ハッシュタグ5個ずつ付けてください。') +
      '<ul class="s-list" style="margin-top:.8cqw"><li class="s-list-callout">「長くて難しそう…」 → 実は3つの部品しかありません！</li></ul>' +
      '</div></section>';
  }

  function slide19() {
    return '<section class="slide" data-section="part2" data-title="プロンプトの3要素" data-notes="どんなに長いプロンプトも、この3つに分解できます。役割、文脈、出力形式。これだけです。役割はAIにどんな立場で答えてほしいかを伝える部分。文脈はあなたの状況や業種を伝える部分。出力形式はどんな形で答えてほしいかを指定する部分。この3つを覚えてください。">' +
      H('実は、たった3つの部品でできている！') +
      '<div class="slide-content">' +
      '<div class="s-flow">' +
      '<div class="s-flow-step"><div class="s-flow-num">①</div><div class="s-flow-label">役割</div><div class="s-flow-desc">AIに「どんな立場で<br>答えるか」を伝える</div></div>' +
      '<div class="s-flow-step"><div class="s-flow-num">②</div><div class="s-flow-label">文脈</div><div class="s-flow-desc">あなたの業種・状況・<br>目的を伝える</div></div>' +
      '<div class="s-flow-step"><div class="s-flow-num">③</div><div class="s-flow-label">出力形式</div><div class="s-flow-desc">欲しい答えの<br>形を指定する</div></div>' +
      '</div>' +
      '<div class="s-callout" style="margin-top:1cqw">この3つが分かれば、どんなプロンプトも読み解けます。</div>' +
      '</div></section>';
  }

  function slide20() {
    return '<section class="slide" data-section="part2" data-title="要素①役割" data-notes="まず役割の部分です。プロンプトの最初に書いてあることが多い。あなたは〇〇の専門家です、という書き方をします。なぜ役割を与えるかというと、同じ質問でも専門家としての視点で答えてくれるからです。素人に聞くより、専門家に聞いた方がいい答えが返ってくる、それと同じです。">' +
      H('要素① 役割 — AIに「立場」を与える') +
      '<div class="slide-content">' +
      P('あなたはSNSマーケティングの専門家です。') +
      '<ul class="s-list" style="margin-top:.8cqw">' +
      '<li class="s-list-callout">「あなたは〇〇の専門家です」と最初に伝えるだけ</li>' +
      '<li class="s-list-arrow">例：「あなたはメール文章のプロです」</li>' +
      '<li class="s-list-arrow">例：「あなたはベテランの採用担当者です」</li>' +
      '<li class="s-list-head">→ 役割を与えると、答えの質と視点が上がる</li>' +
      '</ul></div></section>';
  }

  function slide21() {
    return '<section class="slide" data-section="part2" data-title="要素②文脈" data-notes="次は文脈の部分です。ここが一番大事です。あなたの業種、お客さんの特徴、今の状況を伝える部分です。ここを自分のビジネスに書き換えるだけで、誰でも使えるプロンプトになります。もらったプロンプトに【】や___で空欄になっている場所があれば、そこがここです。">' +
      H('要素② 文脈 — あなたの情報を入れる') +
      '<div class="slide-content">' +
      P('私は地方の小さなカフェを経営しています。\n客層は30〜50代の女性が中心です。\nInstagramのフォロワーを増やしたいと思っています。') +
      '<ul class="s-list" style="margin-top:.8cqw">' +
      '<li class="s-list-callout">ここだけ「自分のビジネス」に書き換えればOK</li>' +
      '<li class="s-list-arrow">業種・商品・ターゲット顧客・困っていること</li>' +
      '<li class="s-list-head">→ ここを変えるだけで「自分専用プロンプト」になる</li>' +
      '</ul></div></section>';
  }

  function slide22() {
    return '<section class="slide" data-section="part2" data-title="要素③出力形式" data-notes="最後は出力形式です。どんな形で答えてほしいかを指定する部分です。箇条書きで、メール形式で、3パターン作って、200文字以内で、など。形式を指定するとそのまま使えるアウトプットが出てきます。ここも最初はもらったままで大丈夫です。">' +
      H('要素③ 出力形式 — 欲しい「形」を指定する') +
      '<div class="slide-content">' +
      P('Instagram投稿文を3パターン作ってください。\n各200文字以内、ハッシュタグ5個ずつ付けてください。') +
      '<ul class="s-list" style="margin-top:.8cqw">' +
      '<li class="s-list-callout">「〇〇の形式で」「〇〇パターン作って」と指定するだけ</li>' +
      '<li class="s-list-arrow">「メール形式で」「箇条書きで5つ」「表にして」など</li>' +
      '<li class="s-list-head">→ 形を指定するとそのまま使えるアウトプットが出る</li>' +
      '</ul></div></section>';
  }

  function slide23() {
    return '<section class="slide" data-section="part2" data-title="3要素を合わせた完全版" data-notes="先ほどの3要素を合わせると、こういうプロンプトになります。先頭が役割、真ん中が文脈、最後が出力形式です。このまま貼り付けてみてください。あとで文脈の部分だけを自分のビジネスに書き換えれば、あなただけのプロンプトになります。">' +
      H('3要素を合わせると、こうなる') +
      '<div class="slide-content">' +
      P('あなたはSNSマーケティングの専門家です。\n\n私は地方の小さなカフェを経営しています。\n客層は30〜50代の女性が中心です。\nInstagramのフォロワーを増やしたいと思っています。\n\nInstagram投稿文を3パターン作ってください。\n各200文字以内、ハッシュタグ5個ずつ付けてください。') +
      '</div></section>';
  }

  function slide24() {
    return '<section class="slide" data-section="part2" data-title="【】と___は自分情報入れる場所" data-notes="もらったプロンプトを見ると、カッコや下線で空欄になっている場所があることがあります。そこがあなたの情報を入れる場所のサインです。【あなたの業種】とあれば飲食業とか美容業とか入れる。___があれば商品名を入れる。そこだけ変えれば完成です。">' +
      H('【】と＿＿は「あなたが埋める」サイン') +
      '<div class="slide-content">' +
      P('あなたは【あなたの業種】のビジネスオーナーを支援する\nマーケティングの専門家です。\n\n私は【地域・規模】で【商品・サービス】を提供しています。\n主なターゲットは【ターゲット顧客】です。\n\n【目的】のために使える投稿文を3つ作ってください。') +
      '<ul class="s-list" style="margin-top:.8cqw"><li class="s-list-callout">【】や＿＿の部分だけを自分の情報に入れ替えるだけ！</li></ul>' +
      '</div></section>';
  }

  function slide25() {
    return '<section class="slide" data-section="part2" data-title="わからなければAI自身に聞く" data-notes="プロンプトの意味がわからない部分があっても大丈夫です。そのプロンプトをそのままAIに見せて、これはどういう意味ですか、どう使えばいいですかと聞いてしまいましょう。AIは自分への指示書を自分で説明してくれます。困ったときの最強技です。">' +
      H('わからなければ、AI自身に聞いてしまおう') +
      '<div class="slide-content">' +
      P('このプロンプトはどういう意味ですか？\n私は【飲食店経営者】です。\nどこをどう変えればいいか教えてください。\n\n---ここにもらったプロンプトを貼り付ける---') +
      '<ul class="s-list" style="margin-top:.8cqw">' +
      '<li class="s-list-callout">AIは自分への指示書を、自分で説明してくれます</li>' +
      '<li class="s-list-arrow">「〇〇の部分に何を入れればいい？」と聞くのもアリ</li>' +
      '<li class="s-list-head">→ 困ったときの最強技です</li>' +
      '</ul></div></section>';
  }

  function slide26() {
    return '<section class="slide" data-section="part2" data-title="PART02 まとめ" data-notes="PART02のまとめです。どんなプロンプトも役割・文脈・出力形式の3要素でできています。文脈の部分だけ自分のビジネスに書き換えればOKです。【】や___は自分情報を入れるサインです。わからなければAI自身に聞けばいい。この4点を覚えておいてください。">' +
      H('PART 02 まとめ') +
      '<div class="slide-content"><ul class="s-list">' +
      '<li class="s-list-callout">どんなプロンプトも「役割・文脈・出力形式」の3要素</li>' +
      '<li class="s-list-callout">文脈の部分だけ「自分のビジネス」に書き換えればOK</li>' +
      '<li class="s-list-callout">【】や＿＿は「あなたの情報を入れるサイン」</li>' +
      '<li class="s-list-callout">わからなければ「このプロンプトをどう使えばいい？」とAIに聞く</li>' +
      '</ul></div></section>';
  }

  /* ===================================================
     PART 03 — 実際にやってみよう！
     =================================================== */

  function slide27() {
    return '<section class="slide slide-section" data-section="part3" data-title="PART 03" data-notes="">' +
      '<div class="slide-content"><div class="s-section-accent-bar"></div>' +
      '<div class="s-section-chapter">PART 03</div>' +
      '<h1 class="s-section-title">実際に<br>やってみよう！</h1>' +
      '<p class="s-section-lead">3種類のワークで「使えた！」を体験する</p>' +
      '</div></section>';
  }

  function slide28() {
    return '<section class="slide" data-section="part3" data-title="ワーク①メール返信" data-notes="最初のワークです。メール返信のプロンプトです。コピーボタンを押してChatGPTやGeminiに貼り付けてみてください。30秒で丁寧なお断りメールが完成します。">' +
      H('ワーク① メール返信 — コピーして貼るだけ！') +
      '<div class="slide-content">' +
      P('あなたは丁寧なビジネス文章の専門家です。\n\n以下の状況で、相手への感謝を伝えつつ\nお断りするメールを書いてください。\n\n【状況】\n相手：取引先（例：田中商事）\n内容：今回の提案を予算の都合で見送りたい\nトーン：申し訳なさを伝えつつ、今後の関係は維持したい\n\nメール形式（件名・本文）で書いてください。') +
      '</div></section>';
  }

  function slide29() {
    return '<section class="slide" data-section="part3" data-title="ワーク①実践" data-notes="実際にやってみてください。コピーして、ChatGPTかGeminiに貼り付けて、Enterキーを押すだけです。どうですか？30秒でメールが完成しますよね。これがAIの力です。ここで大事なことがあります。AIが書いたメールは、必ず自分の目で読んで確認してから送ってください。">' +
      H('今すぐやってみましょう！') +
      '<div class="slide-content"><div class="s-steps">' +
      '<div class="s-step-row"><div class="s-step-num">①</div><div class="s-step-text">前のスライドの「コピー」ボタンを押す</div></div>' +
      '<div class="s-step-row"><div class="s-step-num">②</div><div class="s-step-text">ChatGPT または Gemini を開いてチャットボックスに貼り付ける</div></div>' +
      '<div class="s-step-row"><div class="s-step-num">③</div><div class="s-step-text">Enterキーを押す → AIが返事を書いてくれます</div></div>' +
      '</div>' +
      '<div class="s-callout" style="margin-top:.8cqw"><strong>⚠ 大事なこと：</strong>送信前には必ず自分の目で内容を確認してください。</div>' +
      '</div></section>';
  }

  function slide30() {
    return '<section class="slide" data-section="part3" data-title="ワーク②SNS投稿" data-notes="2番目のワークです。SNS投稿文のプロンプトです。【】の部分をあなたのお店の情報に変えてから試してください。どんな業種でも使えるように【】で空欄にしてあります。">' +
      H('ワーク② SNS投稿文 — 【】をあなたの情報に変えて！') +
      '<div class="slide-content">' +
      P('あなたはSNSマーケティングの専門家です。\n\n私は【あなたの業種・業態（例：地方のカフェ）】を\n経営しています。\nターゲット客層は【例：30〜50代の女性】です。\n\n【商品名・サービス名・今月の特集テーマ】を\n紹介するInstagram投稿文を3パターン作ってください。\n各パターン150文字以内、ハッシュタグ5個つきで。') +
      '</div></section>';
  }

  function slide31() {
    return '<section class="slide" data-section="part3" data-title="ワーク②実践" data-notes="【】の部分をあなたの業種と商品に変えてから試してください。3パターン一気に出てきますよ。全部が完璧じゃなくてもOKです。一番気に入ったものを選んで、少し手直しして使えばいいんです。このスピードが普通になると、SNS更新がどれだけ楽になるか想像してみてください。">' +
      H('ワーク② — 【】を自分の情報に変えて試してみよう！') +
      '<div class="slide-content"><ul class="s-list">' +
      '<li class="s-list-callout">【】の部分だけあなたの業種・商品に変えてコピペ</li>' +
      '<li class="s-list-arrow">全部が完璧じゃなくてもOK → 一番いいのを選んで手直しする</li>' +
      '<li class="s-list-arrow">「もっとカジュアルに」「もっと短く」と追加指示もできる</li>' +
      '<li class="s-list-head">→ このスピードで毎週のSNS更新ができるようになります</li>' +
      '</ul>' +
      '<div class="s-callout" style="margin-top:.8cqw">3パターン一気に出てくる体験をしてみてください！</div>' +
      '</div></section>';
  }

  function slide32() {
    return '<section class="slide" data-section="part3" data-title="ワーク③議事録まとめ" data-notes="3番目のワークです。議事録や会議メモの整理です。会議後のメモ書きをAIに渡すと、決定事項・アクション・担当者の形式に整えてくれます。ここに貼り付けるのは仮のメモで構いません。実際には会議後に自分のメモを貼り付けて使ってください。">' +
      H('ワーク③ 議事録まとめ — メモを貼るだけ！') +
      '<div class="slide-content">' +
      P('以下の会議メモを議事録に整えてください。\n\n---メモをここに貼り付ける---\n（例：今日の会議。新商品Aについて議論。\n田中さんが来月販売開始を提案。\n予算は山田さんが確認。次回は3週間後）\n\n以下の形式でまとめてください：\n・決定事項\n・アクションアイテム（担当者・期日）\n・次回確認事項') +
      '</div></section>';
  }

  function slide33() {
    return '<section class="slide" data-section="part3" data-title="ワーク③実践" data-notes="実際にやってみてください。会議のメモをどんな形でも貼り付けて送るだけです。箇条書きでも走り書きでも大丈夫です。AIがちゃんと整理してくれます。月次報告書、日報の下書きも同じやり方でできます。">' +
      H('ワーク③ — メモ書きをそのまま貼り付けてOK！') +
      '<div class="slide-content"><ul class="s-list">' +
      '<li class="s-list-callout">走り書き・箇条書き・どんな形のメモでもOK</li>' +
      '<li class="s-list-arrow">月次報告書・日報の下書きも同じやり方で</li>' +
      '<li class="s-list-arrow">「もっと丁寧に」「経営者向けに要約して」と追加指示できる</li>' +
      '<li class="s-list-head">→ ゼロから書く時間をほぼゼロにできる</li>' +
      '</ul>' +
      '<div class="s-callout" style="margin-top:.8cqw">手書きメモを写真に撮って貼り付けることも可能です。</div>' +
      '</div></section>';
  }

  function slide34() {
    return '<section class="slide" data-section="part3" data-title="精度アップの続き言葉" data-notes="最初に出てきた答えがイメージと違っても大丈夫です。この続き言葉を試してください。もっと短くして、もっとカジュアルに、30代女性に刺さる言い方で、など追加で指示するだけで精度が上がります。最初から100点を目指さなくていいです。60点の答えを少しずつ修正していけばいいんです。">' +
      H('「続き言葉」で精度アップ — そのまま使えます') +
      '<div class="slide-content">' +
      P('もっと短くして（100文字以内に）\n\nもっとカジュアルな言い方に変えて\n\n30代女性に刺さる言葉に変えて\n\n具体的な数字を入れて\n\nさらに3パターン追加して') +
      '<ul class="s-list" style="margin-top:.8cqw"><li class="s-list-callout">最初から100点を目指さない。60点から対話で磨いていく</li></ul>' +
      '</div></section>';
  }

  function slide35() {
    return '<section class="slide" data-section="part3" data-title="フィードバックループ" data-notes="AIを使いこなすコツはこのループです。まず送る、出力を見る、追加指示する、また確認する。この繰り返しで100点に近づいていきます。一発で完璧を目指す必要はありません。会話を重ねるほど精度が上がります。">' +
      H('フィードバックループ — 対話を重ねて100点に近づく') +
      '<div class="slide-content">' +
      '<div class="s-flow">' +
      '<div class="s-flow-step"><div class="s-flow-num">①</div><div class="s-flow-label">送る</div><div class="s-flow-desc">コピペして送信<br>（60点でOK）</div></div>' +
      '<div class="s-flow-step"><div class="s-flow-num">②</div><div class="s-flow-label">見る</div><div class="s-flow-desc">出力内容を<br>確認する</div></div>' +
      '<div class="s-flow-step"><div class="s-flow-num">③</div><div class="s-flow-label">指示</div><div class="s-flow-desc">「もう少し〇〇して」<br>と追加で送る</div></div>' +
      '<div class="s-flow-step"><div class="s-flow-num">④</div><div class="s-flow-label">完成</div><div class="s-flow-desc">100点に<br>近づく</div></div>' +
      '</div>' +
      '<div class="s-callout" style="margin-top:1cqw">一発で完璧を目指さなくていい。<strong>対話を重ねるほど上手くなります。</strong></div>' +
      '</div></section>';
  }

  function slide36() {
    return '<section class="slide" data-section="part3" data-title="AIが嘘をつくことがある" data-notes="ひとつだけ注意点をお伝えします。AIは自信満々に間違った情報を出すことがあります。これをハルシネーションといいます。特に、数字・法律・固有名詞は要注意です。対策はシンプルです。数字や法律情報は必ず自分で確認する。AIは文章を作るのが仕事で、事実を保証するのは人間の仕事です。">' +
      H('AIが嘘をつくことがある — ハルシネーション') +
      '<div class="slide-content">' +
      '<div class="s-risk-list">' +
      '<div class="s-risk-item"><div class="s-risk-header"><span class="s-risk-badge high">要注意</span><span class="s-risk-title">特にこの3つは自分で確認が必要</span></div>' +
      '<div class="s-risk-body">① 数字・統計データ　② 法律・制度の内容　③ 固有名詞（会社名・人名・地名）' +
      '<div class="s-risk-proposal">対策：数字・法律・固有名詞は必ずネットや資料で裏取りする</div></div></div>' +
      '</div>' +
      '<div class="s-callout" style="margin-top:.8cqw">AIは「文章を作る担当」。<strong>事実確認は「人間の担当」です。</strong></div>' +
      '</div></section>';
  }

  function slide37() {
    return '<section class="slide" data-section="part3" data-title="安全に使う3つのルール" data-notes="安全に使うための3つのルールです。個人情報は入力しない、数字や法律は確認する、送信前に自分の目で読む。この3つだけ守れば、安心してAIを活用できます。これだけでほとんどのリスクをカバーできます。">' +
      H('安全に使う 3つのルール') +
      '<div class="slide-content"><div class="s-steps">' +
      '<div class="s-step-row"><div class="s-step-num">①</div><div class="s-step-text"><strong>個人情報は入力しない</strong> — お客様の名前・住所・電話番号はNG</div></div>' +
      '<div class="s-step-row"><div class="s-step-num">②</div><div class="s-step-text"><strong>数字・法律は自分で確認</strong> — AIの出力をそのまま信じない</div></div>' +
      '<div class="s-step-row"><div class="s-step-num">③</div><div class="s-step-text"><strong>送信前に必ず自分で読む</strong> — 最終確認は必ず人間が行う</div></div>' +
      '</div>' +
      '<ul class="s-list" style="margin-top:1cqw"><li class="s-list-callout">この3つさえ守れば、安心してAIを使い続けられます</li></ul>' +
      '</div></section>';
  }

  function slide38() {
    return '<section class="slide" data-section="part3" data-title="PART03 まとめ" data-notes="PART03のまとめです。メール返信・SNS投稿・議事録まとめ、どれもコピペだけで使えましたね。続き言葉で精度を上げる。フィードバックループで対話しながら磨く。数字・法律は確認する。個人情報は入力しない。この流れを覚えておいてください。">' +
      H('PART 03 まとめ') +
      '<div class="slide-content"><ul class="s-list">' +
      '<li class="s-list-callout">メール返信・SNS投稿・議事録まとめ — コピペだけで使えた</li>' +
      '<li class="s-list-callout">「もっと〇〇して」の続き言葉で精度アップできる</li>' +
      '<li class="s-list-callout">フィードバックループで対話を重ねると100点に近づく</li>' +
      '<li class="s-list-callout">数字・法律は自分で確認。個人情報は入力しない</li>' +
      '</ul></div></section>';
  }

  /* ===================================================
     PART 04 — あなたの業種で使い倒す
     =================================================== */

  function slide39() {
    return '<section class="slide slide-section" data-section="part4" data-title="PART 04" data-notes="">' +
      '<div class="slide-content"><div class="s-section-accent-bar"></div>' +
      '<div class="s-section-chapter">PART 04</div>' +
      '<h1 class="s-section-title">あなたの業種で<br>使い倒す！</h1>' +
      '<p class="s-section-lead">業種別のプロンプト例を今日持ち帰る</p>' +
      '</div></section>';
  }

  function slide40() {
    return '<section class="slide" data-section="part4" data-title="飲食店・カフェ" data-notes="飲食店やカフェの方向けです。毎日のInstagram更新、Googleマップの口コミ返信、季節メニューの告知文。コピーして業種・商品名を入れ替えてください。">' +
      H('飲食店・カフェ の活用例') +
      '<div class="slide-content">' +
      P('あなたは飲食店のSNSマーケティングの専門家です。\n\n私は【地域】の【カフェ・ランチ店などの業態】です。\n今月のおすすめは【商品名・メニュー名】です。\n\nInstagram用の投稿文を2パターン作ってください。\n各150文字以内、ハッシュタグ5個つきで。') +
      '<ul class="s-list" style="margin-top:.6cqw"><li class="s-list-arrow">口コミ返信・メニュー告知・スタッフ募集文にも使えます</li></ul>' +
      '</div></section>';
  }

  function slide41() {
    return '<section class="slide" data-section="part4" data-title="小売・雑貨店" data-notes="小売・雑貨店の方向けです。商品POPの文章、セールの告知、メールマガジンなどに使えます。">' +
      H('小売・雑貨店 の活用例') +
      '<div class="slide-content">' +
      P('あなたはリテールマーケティングの専門家です。\n\n私は【地域】で【雑貨・アパレルなどの業態】を\n経営しています。\n紹介したい商品：【商品名・特徴】\nターゲット：【どんなお客様向けか】\n\nSNS投稿文と商品POP用の一言コピーを\n各2パターンずつ作ってください。') +
      '<ul class="s-list" style="margin-top:.6cqw"><li class="s-list-arrow">セール告知・新商品紹介・メルマガにも応用できます</li></ul>' +
      '</div></section>';
  }

  function slide42() {
    return '<section class="slide" data-section="part4" data-title="美容サロン" data-notes="美容・エステ・ネイルサロンの方向けです。施術メニューの紹介文、来店後のフォローメッセージ、口コミへのお礼返信文などに使えます。">' +
      H('美容サロン の活用例') +
      '<div class="slide-content">' +
      P('あなたは美容サロンのSNS・集客の専門家です。\n\n私は【地域】で【ヘアサロン・エステ・ネイルなど】を\n運営しています。\n紹介したいメニュー：【メニュー名・特徴・価格帯】\n\n女性客に響くInstagram投稿文を2パターンと\nGoogleマップ口コミへの返信例を1つ作ってください。') +
      '<ul class="s-list" style="margin-top:.6cqw"><li class="s-list-arrow">来店前リマインドLINEメッセージにも応用できます</li></ul>' +
      '</div></section>';
  }

  function slide43() {
    return '<section class="slide" data-section="part4" data-title="建設・工務店" data-notes="建設・工務店の方向けです。施工事例の紹介文、アフターフォローメール、求人票の作成などに使えます。技術は得意でも文章は苦手、という方にとくに効果的です。">' +
      H('建設・工務店 の活用例') +
      '<div class="slide-content">' +
      P('あなたは建設業のマーケティングと採用の専門家です。\n\n私は【地域】で【リフォーム・新築・内装など】を\n行う工務店です。\n\n①ホームページ掲載用の施工事例紹介文（200文字）\n②スタッフ向け求人票のキャッチコピーと仕事内容\n\nの2つを作ってください。') +
      '<ul class="s-list" style="margin-top:.6cqw"><li class="s-list-arrow">アフターフォームメール・現場安全マニュアルにも使えます</li></ul>' +
      '</div></section>';
  }

  function slide44() {
    return '<section class="slide" data-section="part4" data-title="士業・コンサル" data-notes="士業・コンサルタントの方向けです。専門用語をわかりやすく翻訳して伝える、提案書の文章下書き、ニュースレターなどに効果的です。">' +
      H('士業・コンサル の活用例') +
      '<div class="slide-content">' +
      P('あなたはビジネス文書と分かりやすい説明が得意な\nコンサルタントです。\n\n私は【税理士・社労士・行政書士などの業種】です。\n\n以下の専門的な内容を、\n経営者（IT・法律の知識なし）向けに\nわかりやすく説明する文章に書き直してください。\n\n---専門的な内容をここに貼り付ける---') +
      '<ul class="s-list" style="margin-top:.6cqw"><li class="s-list-arrow">ニュースレター・提案書・セミナー案内文にも使えます</li></ul>' +
      '</div></section>';
  }

  function slide45() {
    return '<section class="slide" data-section="part4" data-title="ワーク④自分の業種で" data-notes="最後のワークです。あなたの業種に合わせたプロンプトを作ってみましょう。このテンプレートの【】の部分をあなたの情報に変えるだけで完成します。これがあなたオリジナルの最初のプロンプトになります。">' +
      H('ワーク④ — あなたの業種で使えるプロンプトを作ろう！') +
      '<div class="slide-content">' +
      P('あなたは私のビジネスをよく知る優秀なアシスタントです。\n\n【私のビジネス情報】\n業種：___\n主な商品・サービス：___\nターゲット顧客：___\n今一番困っていること：___\n\n上の情報をもとに、私が今すぐ試せる\nAIの活用アイデアを5つ提案してください。') +
      '</div></section>';
  }

  function slide46() {
    return '<section class="slide" data-section="part4" data-title="ワーク④実践" data-notes="【】の部分をあなたのビジネス情報に変えて試してみてください。AIが5つのアイデアを出してくれます。全部試す必要はありません。一番できそうなものひとつだけ、今週試してみてください。それだけでOKです。">' +
      H('ワーク④ — 今週試すアイデアを1つ選ぼう！') +
      '<div class="slide-content"><ul class="s-list">' +
      '<li class="s-list-callout">AIが出した5つのアイデアを確認してください</li>' +
      '<li class="s-list-arrow">全部やろうとしなくていい</li>' +
      '<li class="s-list-arrow">「一番できそう」「一番面白そう」な1つだけ選ぶ</li>' +
      '<li class="s-list-head">→ その1つを今週試してみることが、最初のゴールです</li>' +
      '</ul>' +
      '<div class="s-callout" style="margin-top:.8cqw">選んだアイデアを隣の方に教えてあげてください！</div>' +
      '</div></section>';
  }

  /* ===================================================
     ROI・クロージング
     =================================================== */

  function slide47() {
    return '<section class="slide slide-metric" data-section="closing" data-title="ROI試算" data-notes="数字でお伝えします。たとえばメール作成。一通書くのに平均30分かかっているとします。AIを使うと5分で済む。週5通書く方なら、週に125分、月に約500分、つまり月8時間以上の時間が節約できます。時給3000円で換算すると月24000円分。年間で29万円分の時間が返ってきます。">' +
      '<div class="slide-content slide-content-center">' +
      '<p class="s-metric-lead">メール作成だけでも、月に</p>' +
      '<div class="s-metric-value">8<span style="font-size:0.35em">時間</span><span style="font-size:0.25em;color:#fff;font-weight:400;margin-left:.3em">削減</span></div>' +
      '<p class="s-metric-desc">（週5通 × 25分削減 = 月125分 → 月8時間超）</p>' +
      '<p class="s-metric-desc" style="margin-top:.5cqw">SNS・議事録・報告書まで広げると…さらに何倍にも</p>' +
      '<p class="s-metric-source">※ 参考計算値。業種・業務量により異なります</p>' +
      '</div></section>';
  }

  function slide48() {
    return '<section class="slide" data-section="closing" data-title="1日5分の積み重ね" data-notes="1日5分だけAIを使ってみる。この積み重ねが、3ヶ月後には劇的な変化になります。最初の1週間は試す段階。1ヶ月後には定型業務がどんどん速くなる。3ヶ月後にはスタッフへの展開も始められる。今日からその旅が始まります。">' +
      H('1日5分の積み重ねで変わること') +
      '<div class="slide-content"><div class="s-steps">' +
      '<div class="s-step-row"><div class="s-step-num">1週</div><div class="s-step-text"><strong>まず試す</strong> — 1日1つのプロンプトを実際に使ってみる</div></div>' +
      '<div class="s-step-row"><div class="s-step-num">1ヶ月</div><div class="s-step-text"><strong>定型化</strong> — 使えたプロンプトを保存してライブラリ化する</div></div>' +
      '<div class="s-step-row"><div class="s-step-num">3ヶ月</div><div class="s-step-text"><strong>チームへ</strong> — スタッフ・家族に広げて効果を何倍にもする</div></div>' +
      '</div>' +
      '<div class="s-callout" style="margin-top:.8cqw">最初の一歩は<strong>今日ここで踏み出しています。</strong></div>' +
      '</div></section>';
  }

  function slide49() {
    return '<section class="slide slide-section" data-section="closing" data-title="今日からの3ステップ" data-notes="">' +
      '<div class="slide-content"><div class="s-section-accent-bar"></div>' +
      '<div class="s-section-chapter">CLOSING</div>' +
      '<h1 class="s-section-title">今日からの<br>3ステップ</h1>' +
      '<p class="s-section-lead">帰ってすぐできることを確認しましょう</p>' +
      '</div></section>';
  }

  function slide50() {
    return '<section class="slide" data-section="closing" data-title="Step1 今日帰ったら" data-notes="今日帰ったらやること、たったひとつです。今日使ったプロンプトのうち、一番役に立ちそうなものをスマホのメモ帳かGoogleドキュメントに保存してください。それだけです。保存することで、明日からすぐ使えます。">' +
      H('Step 1 — 今日帰ったらまずこれをやる') +
      '<div class="slide-content">' +
      P('【今日保存するプロンプト テンプレ】\n\nあなたは【役割（例：ビジネス文章の専門家）】です。\n\n私は【あなたの業種・ビジネス概要】を\n経営しています。\n\n【今日一番役に立ったお願い内容】を\n【欲しい形式・パターン数】で作ってください。') +
      '<ul class="s-list" style="margin-top:.8cqw"><li class="s-list-callout">このテンプレをコピーしてメモ帳に保存するだけでOK！</li></ul>' +
      '</div></section>';
  }

  function slide51() {
    return '<section class="slide" data-section="closing" data-title="Step2 今週中に" data-notes="今週中にやることは3つです。保存したプロンプトを1回使う。使えたら「このプロンプト良かった」とメモを一言足す。そしてもう1種類、別の業務で試してみる。3つとも合わせて30分以内でできます。">' +
      H('Step 2 — 今週中にこれをやる') +
      '<div class="slide-content"><div class="s-steps">' +
      '<div class="s-step-row"><div class="s-step-num">①</div><div class="s-step-text">保存したプロンプトを1回実際の業務で使ってみる</div></div>' +
      '<div class="s-step-row"><div class="s-step-num">②</div><div class="s-step-text">使えたら「こう変えると良かった」と一言メモを足す</div></div>' +
      '<div class="s-step-row"><div class="s-step-num">③</div><div class="s-step-text">もう1種類、別の業務（SNS・議事録など）でも試してみる</div></div>' +
      '</div>' +
      '<div class="s-callout" style="margin-top:.8cqw">3つ合わせて<strong>30分以内</strong>でできます。</div>' +
      '</div></section>';
  }

  function slide52() {
    return '<section class="slide" data-section="closing" data-title="Step3 1ヶ月後には" data-notes="1ヶ月後には、こんな状態になっています。何種類かのプロンプトが手元にある。定型業務の時間が目に見えて短くなっている。周りの人に教えてあげたくなっている。今日から始めれば、1ヶ月後には全部体験できます。">' +
      H('Step 3 — 1ヶ月後にこれができている') +
      '<div class="slide-content"><div class="s-point-list">' +
      '<div class="s-point-row"><div class="s-point-badge">1</div><div class="s-point-content"><div class="s-point-title">手元に5〜10個の「使えるプロンプト」が揃っている</div><div class="s-point-desc">あなただけの業種特化プロンプトライブラリの完成</div></div></div>' +
      '<div class="s-point-row"><div class="s-point-badge">2</div><div class="s-point-content"><div class="s-point-title">定型業務の時間が目に見えて短くなっている</div><div class="s-point-desc">メール・SNS・議事録で週に2〜3時間は戻ってくる</div></div></div>' +
      '<div class="s-point-row"><div class="s-point-badge">3</div><div class="s-point-content"><div class="s-point-title">「スタッフにも使わせたい」と思い始めている</div><div class="s-point-desc">一人から始めて、チームへ広げるタイミング</div></div></div>' +
      '</div></div></section>';
  }

  function slide53() {
    return '<section class="slide" data-section="closing" data-title="今動く理由" data-notes="最後に一つだけ聞いてください。今日学んだことを明日から使い始めた人と、来月から始めようと思っている人では、1年後に大きな差が生まれます。AI活用は早く始めれば始めるほど、その差が広がります。今日が一番早いスタートラインです。">' +
      H('今日動き出す理由') +
      '<div class="slide-content"><div class="s-compare">' +
      '<div class="s-compare-col positive"><div class="s-compare-badge">今日から始めた場合</div>' +
      '<div class="s-compare-title">1ヶ月後</div>' +
      '<ul class="s-compare-items"><li>プロンプトライブラリ完成</li><li>定型業務が速くなっている</li><li>スタッフへ展開スタート</li></ul></div>' +
      '<div class="s-compare-col neutral"><div class="s-compare-badge">「来月から始めよう」の場合</div>' +
      '<div class="s-compare-title">1ヶ月後</div>' +
      '<ul class="s-compare-items"><li>「まだ始めていない…」</li><li>競合は先に進んでいる</li><li>また来月に先送り…</li></ul></div>' +
      '</div>' +
      '<div class="s-callout" style="margin-top:.8cqw"><strong>今日が、あなたにとって一番早いスタートラインです。</strong></div>' +
      '</div></section>';
  }

  function slide54() {
    return '<section class="slide" data-section="closing" data-title="継続フォロー" data-notes="今日で終わりではありません。このセミナーの参加者の方には、継続してサポートする場を用意しています。プロンプトを試してみてわからないこと、うまくいかないことがあれば、ぜひ活用してください。">' +
      H('継続サポートのご案内') +
      '<div class="slide-content"><div class="s-steps">' +
      '<div class="s-step-row"><div class="s-step-num">①</div><div class="s-step-text"><strong>LINEグループ</strong> — 参加者同士で質問・活用事例をシェアできる場</div></div>' +
      '<div class="s-step-row"><div class="s-step-num">②</div><div class="s-step-text"><strong>プロンプト資料PDF</strong> — 今日使ったプロンプト集を後でお渡しします</div></div>' +
      '<div class="s-step-row"><div class="s-step-num">③</div><div class="s-step-text"><strong>次回セミナー</strong> — 「実践編：プロンプトを業務に組み込む」開催予定</div></div>' +
      '</div>' +
      '<div class="s-callout" style="margin-top:.8cqw">一人で悩まないでください。<strong>一緒に学ぶ仲間がいます。</strong></div>' +
      '</div></section>';
  }

  function slide55() {
    return '<section class="slide" data-section="closing" data-title="CTA" data-notes="今日一つだけお願いです。帰ってから1時間以内にスマホを開いて、今日使ったプロンプトを1回だけ自分のビジネスで試してみてください。それだけです。たった1回の体験が、あなたのAI活用の第一歩になります。">' +
      H('今日、帰って1時間以内にこれをやろう') +
      '<div class="slide-content">' +
      '<div class="s-flow">' +
      '<div class="s-flow-step"><div class="s-flow-num">①</div><div class="s-flow-label">開く</div><div class="s-flow-desc">ChatGPT か<br>Gemini を開く</div></div>' +
      '<div class="s-flow-step"><div class="s-flow-num">②</div><div class="s-flow-label">貼る</div><div class="s-flow-desc">今日気に入った<br>プロンプトを貼る</div></div>' +
      '<div class="s-flow-step"><div class="s-flow-num">③</div><div class="s-flow-label">使う</div><div class="s-flow-desc">1回だけ<br>実際に試す</div></div>' +
      '</div>' +
      '<div class="s-callout" style="margin-top:1.2cqw"><strong>たった1回の体験が、あなたのAI活用の第一歩です。</strong></div>' +
      '</div></section>';
  }

  function slide56() {
    return '<section class="slide slide-impact" data-section="closing" data-title="最後のメッセージ" data-notes="今日ここに来てくださったみなさんに、もう一度お伝えします。（少し間）コピペひとつで、仕事が変わる。今日体験していただいたことが、その証拠です。難しくありませんでした。特別な知識も必要ありませんでした。あとは使い続けるだけです。あなたのビジネスが、少しでも楽に、少しでも楽しくなることを願っています。">' +
      '<div class="slide-content slide-content-center">' +
      '<p class="s-impact-main">コピペひとつで、<br>仕事が変わる。</p>' +
      '<p class="s-impact-sub">今日、その第一歩を踏み出しました。</p>' +
      '</div></section>';
  }

  function slide57() {
    return '<section class="slide slide-ending" data-section="closing" data-title="ありがとうございました" data-notes="本日はご参加いただき、本当にありがとうございました。これからもAI活用で困ったことがあれば、いつでも声をかけてください。では質疑応答の時間にしましょう。どんなことでも聞いてください。">' +
      '<div class="slide-content slide-content-center">' +
      '<div class="s-ending-main">ご参加ありがとうございました</div>' +
      '<div class="s-ending-bar"></div>' +
      '<div class="s-ending-sub">もらったプロンプトを使い倒そう！<br>有限会社アートソウル ｜ 上村 桂右</div>' +
      '</div></section>';
  }

  /* ===================================================
     Q&A — よくある質問
     =================================================== */

  function slide58() {
    return '<section class="slide slide-section" data-section="qa" data-title="Q&A" data-notes="">' +
      '<div class="slide-content"><div class="s-section-accent-bar"></div>' +
      '<div class="s-section-chapter">Q &amp; A</div>' +
      '<h1 class="s-section-title">質問タイム</h1>' +
      '<p class="s-section-lead">どんなことでも気軽に聞いてください</p>' +
      '</div></section>';
  }

  function slide59() {
    return '<section class="slide" data-section="qa" data-title="Q① 無料で使える？" data-notes="よくある質問です。無料で使えますか？という質問ですが、はい使えます。ChatGPTの無料版、Googleのgemini.google.com、どちらも無料でスタートできます。最初は無料版で十分です。使い慣れてきたら有料版を検討してください。">' +
      H('Q. 無料で使えますか？') +
      '<div class="slide-content">' +
      '<div class="s-point-list">' +
      '<div class="s-point-row"><div class="s-point-badge">A</div><div class="s-point-content"><div class="s-point-title">はい、無料で始められます</div><div class="s-point-desc">ChatGPT（chat.openai.com）の無料版で十分スタートできます</div></div></div>' +
      '<div class="s-point-row"><div class="s-point-badge">補足</div><div class="s-point-content"><div class="s-point-title">Googleの Gemini（gemini.google.com）も無料</div><div class="s-point-desc">Gmailアカウントがあればすぐ使えます</div></div></div>' +
      '<div class="s-point-row"><div class="s-point-badge">有料</div><div class="s-point-content"><div class="s-point-title">月2000円〜3000円の有料版は高性能</div><div class="s-point-desc">まず無料版で使い慣れてから検討でOKです</div></div></div>' +
      '</div></div></section>';
  }

  function slide60() {
    return '<section class="slide" data-section="qa" data-title="Q② スマホで使える？" data-notes="スマホで使えますか？という質問ですが、もちろん使えます。ChatGPTはiPhoneもAndroidもアプリがあります。Geminiも同様です。ブラウザからも使えます。パソコンがなくてもスマホだけで全部できます。">' +
      H('Q. スマホでも使えますか？') +
      '<div class="slide-content">' +
      '<div class="s-point-list">' +
      '<div class="s-point-row"><div class="s-point-badge">A</div><div class="s-point-content"><div class="s-point-title">はい、スマホだけで全部できます</div><div class="s-point-desc">iPhone・Android 両方対応のアプリがあります</div></div></div>' +
      '<div class="s-point-row"><div class="s-point-badge">操作</div><div class="s-point-content"><div class="s-point-title">長押し → コピー → 貼り付け でOK</div><div class="s-point-desc">パソコンのCtrl+C / Ctrl+Vと全く同じことがスマホでできます</div></div></div>' +
      '</div></div></section>';
  }

  function slide61() {
    return '<section class="slide" data-section="qa" data-title="Q③ 日本語でいいの？" data-notes="プロンプトは日本語で書いていいですか？という質問です。もちろんOKです。英語の方が賢い、という話を聞いたことがある方もいるかもしれませんが、日本語でも全く問題ありません。特に日本向けの文章を作る場合は日本語の方が自然な出力になります。">' +
      H('Q. プロンプトは日本語でいいの？') +
      '<div class="slide-content">' +
      '<div class="s-point-list">' +
      '<div class="s-point-row"><div class="s-point-badge">A</div><div class="s-point-content"><div class="s-point-title">日本語で全く問題ありません</div><div class="s-point-desc">日本向けの文章を作るなら日本語の方が自然な出力になります</div></div></div>' +
      '<div class="s-point-row"><div class="s-point-badge">補足</div><div class="s-point-content"><div class="s-point-title">英語が得意な方は英語もOKですが必須ではない</div><div class="s-point-desc">今日のセミナーで使ったプロンプトは全部日本語でした</div></div></div>' +
      '</div></div></section>';
  }

  function slide62() {
    return '<section class="slide" data-section="qa" data-title="Q④ 使ったら学習される？" data-notes="私が入力したことがAIの学習に使われますか？という質問です。これはサービスの設定次第です。ChatGPTの場合、設定でデータを学習に使わないようにする機能があります。個人情報や機密情報を入力しない、というルールを守っていれば、一般的な業務への活用では問題ないと考えてください。">' +
      H('Q. 入力した内容がAIに学習される？') +
      '<div class="slide-content">' +
      '<div class="s-risk-list">' +
      '<div class="s-risk-item"><div class="s-risk-header"><span class="s-risk-badge info">回答</span><span class="s-risk-title">サービスの設定で制御できます</span></div>' +
      '<div class="s-risk-body">ChatGPTは「設定 → データコントロール → モデルの改善に使用しない」でOFF可能<div class="s-risk-proposal">基本ルール：個人情報・社外秘データを入力しなければ一般業務での活用は問題ありません</div></div></div>' +
      '</div></div></section>';
  }

  function slide63() {
    return '<section class="slide" data-section="qa" data-title="Q⑤ 間違えてもいい？" data-notes="間違えたプロンプトを送ってしまったらどうなりますか？という質問はよく受けます。大丈夫です。何も壊れません。AIは怒りません。新しいチャットを開けばリセットできます。むしろ失敗した方が、次どう改善すればいいかがわかる。失敗は最高の教材です。">' +
      H('Q. 間違えたらどうなる？') +
      '<div class="slide-content">' +
      '<div class="s-point-list">' +
      '<div class="s-point-row"><div class="s-point-badge">A</div><div class="s-point-content"><div class="s-point-title">何も壊れません。AIは絶対に怒りません。</div><div class="s-point-desc">新しいチャットを開けばいつでもリセット完了</div></div></div>' +
      '<div class="s-point-row"><div class="s-point-badge">コツ</div><div class="s-point-content"><div class="s-point-title">失敗は最高の教材</div><div class="s-point-desc">「なぜうまくいかなかった？」と気づくことが上達の近道</div></div></div>' +
      '<div class="s-point-row"><div class="s-point-badge">合言葉</div><div class="s-point-content"><div class="s-point-title">「とりあえずコピペしてみる」が最強の一手</div></div></div>' +
      '</div></div></section>';
  }

  /* ===================================================
     REGISTER
     =================================================== */
  window.slideFactories = [
    slide01, slide02, slide03, slide04,
    slide05, slide06, slide07,
    slide08, slide09, slide10, slide11, slide12, slide13, slide14, slide15, slide16,
    slide17, slide18, slide19, slide20, slide21, slide22, slide23, slide24, slide25, slide26,
    slide27, slide28, slide29, slide30, slide31, slide32, slide33, slide34, slide35, slide36, slide37, slide38,
    slide39, slide40, slide41, slide42, slide43, slide44, slide45, slide46,
    slide47, slide48, slide49, slide50, slide51, slide52, slide53, slide54, slide55, slide56, slide57,
    slide58, slide59, slide60, slide61, slide62, slide63
  ];

})();
