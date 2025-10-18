# TODO: Adjust Quiz Timer to Overall 10-Minute Limit

- [x] Change initial timeLeft from 10 to 600 (10 minutes in seconds)
- [x] Modify timer useEffect to decrement timeLeft every second and call finishQuiz() when timeLeft <= 1
- [x] Remove resetting timeLeft to 10 in handleNextQuestion
- [x] Remove setting timeLeft to 0 in handleAnswerSelect
- [x] Update time display to show in MM:SS format
- [x] Update progress bar width calculation to (timeLeft / 600) * 100%
- [x] Ensure quiz ends immediately when overall timer reaches 0
