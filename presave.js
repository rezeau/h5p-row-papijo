var H5PPresave = H5PPresave || {};

/**
 * Aggregate maximum scores from the columns in a RowPapiJo.
 *
 * @param {object} content Row parameters
 * @param {function} finished Callback receiving the maximum score
 */
H5PPresave['H5P.RowPapiJo'] = function (content, finished) {
  var presave = H5PEditor.Presave;
  if (!content || !Array.isArray(content.columns)) {
    throw new presave.exceptions.InvalidContentSemanticsException('Invalid Row Error');
  }

  var score = content.columns
    // Each Row entry wraps its column library in content.
    .map(function (column) {
      return column && column.content;
    })
    .filter(function (action) {
      return action && typeof action === 'object' &&
        typeof action.library === 'string' && action.library.trim() !== '' &&
        action.params && typeof action.params === 'object' && !Array.isArray(action.params);
    })
    .map(function (action) {
      return (new presave).process(action.library, action.params).maxScore;
    })
    .reduce(function (currentScore, scoreToAdd) {
      if (presave.isInt(scoreToAdd)) {
        currentScore += Number(scoreToAdd);
      }
      return currentScore;
    }, 0);

  presave.validateScore(score);
  finished({maxScore: score});
};
