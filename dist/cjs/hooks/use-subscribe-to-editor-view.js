"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.useSubscribeToEditorView = useSubscribeToEditorView;
var _jotai = require("jotai");
var _react = _interopRequireDefault(require("react"));
var _editorState = require("../state/editor-state");
var _editorView = require("../state/editor-view");
var _subscribeOnUpdates = _interopRequireDefault(require("../utils/subscribe-on-updates"));
function _interopRequireDefault(e) { return e && e.__esModule ? e : { "default": e }; }
var cache;
function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var r, c, a = Object.defineProperty, n = { __proto__: null, "default": e }; if (Object(e) !== e) return n; if (cache || "function" != typeof WeakMap || (cache = new WeakMap()), cache) { if (cache.has(e)) return cache.get(e); cache.set(e, n); } for (c in e) "default" !== c && {}.hasOwnProperty.call(e, c) && ((r = a && Object.getOwnPropertyDescriptor(e, c)) && (r.get || r.set) ? a(n, c, r) : n[c] = e[c]); return n; }
function useSubscribeToEditorView(editorView, diffWorkerInstance) {
  var setEditorView = (0, _jotai.useSetAtom)(_editorView.editorViewAtom);
  var setEditorState = (0, _jotai.useSetAtom)(_editorState.editorStateAtom);
  var diffWorker = diffWorkerInstance ? Promise.resolve().then(function () {
    return _interopRequireWildcard(require("../state/json-diff-worker"));
  }).then(function (_ref) {
    var JsonDiffWorker = _ref.JsonDiffWorker;
    return new JsonDiffWorker(diffWorkerInstance);
  }) : Promise.resolve().then(function () {
    return _interopRequireWildcard(require("../state/json-diff-main"));
  }).then(function (_ref2) {
    var JsonDiffMain = _ref2.JsonDiffMain;
    return new JsonDiffMain();
  });
  _react["default"].useEffect(function () {
    // set initial editor state
    setEditorState(editorView.state);

    // store editor view reference
    setEditorView(editorView);

    // historyDispatcher({ type: "reset", payload: { state: editorView.state } });

    (0, _subscribeOnUpdates["default"])(editorView, function (tr, oldState, newState) {
      setEditorState(newState);

      // historyDispatcher({
      //   type: "update",
      //   payload: {
      //     oldState,
      //     newState,
      //     tr,
      //     diffWorker,
      //   },
      // });
    });
  }, [editorView, diffWorker]);
}