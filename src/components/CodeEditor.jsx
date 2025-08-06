/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
import {memo} from 'react'

function CodeEditor({value, onChange, language}) {
  return (
    <textarea
      className="codeEditor"
      value={value ?? ''}
      onChange={e => onChange(e.target.value)}
      spellCheck="false"
      data-gramm="false"
      data-gramm_editor="false"
      data-enable-grammarly="false"
      aria-label={`Editor kode untuk ${language}`}
    />
  )
}

export default memo(CodeEditor)
