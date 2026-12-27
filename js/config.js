/* さんすうドリル 4ねんせい — せってい */
(function (global) {
  'use strict';
  var SD = global.SD = global.SD || {};
  SD.CONFIG = {
    DARUMA_IMAGE: 'img/daruma.svg',
    // 子どもの名前（GitHubで公開されるので ニックネーム）。端末の「なまえ ✎」で かえられます。
    DEFAULT_NAME: 'ゆうくん',
    GOAL_MIN: 15 // 1かいの めやす（ふん）
  };
})(typeof window !== 'undefined' ? window : globalThis);
