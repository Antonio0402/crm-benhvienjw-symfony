/* Shared Interactive Quiz, Recall & Checklist Widget */
(function () {
  function initQuizzes() {
    document.querySelectorAll('[data-quiz]').forEach(function (quiz) {
      var questions = quiz.querySelectorAll('[data-question]');
      var scoreEl = quiz.querySelector('[data-quiz-score]');
      var resetBtn = quiz.querySelector('[data-quiz-reset]');
      var total = questions.length;

      function updateScore() {
        var answered = 0;
        var correct = 0;
        questions.forEach(function (q) {
          if (q.dataset.answered === 'true') {
            answered++;
            if (q.dataset.correct === 'true') correct++;
          }
        });
        if (scoreEl) {
          scoreEl.textContent = answered + ' / ' + total + ' answered (' + correct + ' correct)';
        }
      }

      questions.forEach(function (q) {
        var correctIdx = q.dataset.answer;
        var explanation = q.dataset.explanation || '';
        var options = q.querySelectorAll('.quiz-option');
        var feedback = q.querySelector('.quiz-feedback');

        options.forEach(function (btn, idx) {
          btn.addEventListener('click', function () {
            if (q.dataset.answered === 'true') return;
            q.dataset.answered = 'true';

            var isCorrect = String(idx) === String(correctIdx);
            q.dataset.correct = isCorrect ? 'true' : 'false';

            options.forEach(function (o, oIdx) {
              o.disabled = true;
              if (String(oIdx) === String(correctIdx)) {
                o.classList.add('correct');
              }
            });

            if (!isCorrect) {
              btn.classList.add('incorrect');
            }

            if (feedback) {
              feedback.textContent = (isCorrect ? 'Correct. ' : 'Not quite. ') + explanation;
              feedback.className = 'quiz-feedback visible ' + (isCorrect ? 'ok' : 'bad');
            }

            updateScore();
          });
        });
      });

      if (resetBtn) {
        resetBtn.addEventListener('click', function () {
          questions.forEach(function (q) {
            delete q.dataset.answered;
            delete q.dataset.correct;
            q.querySelectorAll('.quiz-option').forEach(function (o) {
              o.disabled = false;
              o.classList.remove('correct', 'incorrect');
            });
            var feedback = q.querySelector('.quiz-feedback');
            if (feedback) {
              feedback.textContent = '';
              feedback.className = 'quiz-feedback';
            }
          });
          updateScore();
        });
      }

      updateScore();
    });
  }

  function initRecalls() {
    document.querySelectorAll('[data-recall]').forEach(function (box) {
      var btn = box.querySelector('[data-recall-toggle]');
      var answer = box.querySelector('.recall-answer');
      if (!btn || !answer) return;

      btn.addEventListener('click', function () {
        var open = answer.classList.toggle('visible');
        btn.textContent = open ? 'Hide Answer' : 'Check Your Recall';
      });
    });
  }

  function initChecklists() {
    document.querySelectorAll('[data-checklist]').forEach(function (list) {
      var checkboxes = list.querySelectorAll('input[type="checkbox"]');
      var progressEl = list.parentElement.querySelector('[data-checklist-progress]');
      var storageKey = list.dataset.checklistKey || '';

      function render() {
        var done = 0;
        checkboxes.forEach(function (cb) {
          if (cb.checked) done++;
        });
        if (progressEl) {
          progressEl.textContent = done + ' of ' + checkboxes.length + ' steps completed';
        }
      }

      if (storageKey && window.localStorage) {
        try {
          var saved = JSON.parse(localStorage.getItem(storageKey) || '[]');
          checkboxes.forEach(function (cb, i) {
            if (saved[i]) cb.checked = true;
          });
        } catch (_) {}
      }

      checkboxes.forEach(function (cb, i) {
        cb.addEventListener('change', function () {
          if (storageKey && window.localStorage) {
            try {
              var state = Array.from(checkboxes).map(function (c) { return c.checked; });
              localStorage.setItem(storageKey, JSON.stringify(state));
            } catch (_) {}
          }
          render();
        });
      });

      render();
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initQuizzes();
    initRecalls();
    initChecklists();
  });
})();
