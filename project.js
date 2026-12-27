const questionsBox = document.getElementById("questions");
    const resultBox = document.getElementById("result");

    async function loadTest() {
      const response = await fetch("/test");
      const questions = await response.json();
      let html = "";
      for (const q of questions) {
        html += `<fieldset class="question"><legend>${q.id}. ${q.text}</legend><div class="options">`;
        q.options.forEach((option, i) => {
          html += `<label class="option"><input type="radio" name="${q.id}" value="${option}" data-letter="${"ABCD"[i]}">${option}</label>`;
        });
        html += `</div><button class="clear" onclick="clearAnswer(${q.id})">Clear</button></fieldset>`;
      }
      questionsBox.innerHTML = html;
      answersChanged();
    }

    // Runs every time a bubble is filled or cleared
    function answersChanged() {
      const total = document.querySelectorAll(".question").length;
      const answered = document.querySelectorAll("input:checked").length;
      document.getElementById("progress").textContent = `${answered} of ${total} answered`;
      resultBox.hidden = true;   // an old score no longer matches the new answers
    }

    function clearAnswer(questionId) {
      const picked = document.querySelector(`input[name="${questionId}"]:checked`);
      picked.checked = false;
      picked.focus();
      answersChanged();
    }

    async function submitTest() {
      const answers = {};
      for (const picked of document.querySelectorAll("input:checked")) {
        answers[picked.name] = picked.value;
      }
      const response = await fetch("/submit", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({answers: answers}),
      });
      const result = await response.json();
      resultBox.innerHTML = `
        <div class="score">${result.score} / ${result.out_of}</div>
        <div class="count">${result.correct} correct</div>
        <div class="count">${result.wrong} wrong</div>
        <div class="count">${result.skipped} skipped</div>`;
      resultBox.hidden = false;
      resultBox.scrollIntoView({block: "nearest"});
    }

    questionsBox.addEventListener("change", answersChanged);
    loadTest();