/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
import {useEffect, useState, memo} from 'react'
import c from 'clsx'
import modes from '../lib/modes'
import models from '../lib/models'
import Renderer from './Renderer'
import {updateOutputCode, resetOutputCode} from '../lib/actions'
import CodeEditor from './CodeEditor'

function ModelOutput({
  roundId,
  id,
  model,
  outputData,
  originalOutputData,
  outputMode,
  isBusy,
  startTime,
  totalTime,
  gotError
}) {
  const [time, setTime] = useState(0)
  const [showSource, setShowSource] = useState(false)
  const [copied, setCopied] = useState(false)
  const codeIsEdited = outputData !== originalOutputData

  const copySource = () => {
    if (outputMode === 'image') {
      const byteString = atob(outputData.split(',')[1])
      const mimeString = outputData.split(',')[0].split(':')[1].split(';')[0]
      const ab = new ArrayBuffer(byteString.length)
      const ia = new Uint8Array(ab)

      byteString.split('').forEach((char, i) => (ia[i] = char.charCodeAt(0)))

      const item = new ClipboardItem({
        [mimeString]: new Blob([ab], {type: mimeString})
      })
      navigator.clipboard.write([item]).then(() => {
        setCopied(true)
        setTimeout(() => setCopied(false), 1000)
      })
    } else {
      navigator.clipboard.writeText(outputData.trim())
      setCopied(true)
      setTimeout(() => setCopied(false), 1000)
    }
  }

  useEffect(() => {
    let interval

    if (isBusy) {
      interval = setInterval(() => setTime(Date.now() - startTime), 10)
    } else {
      clearInterval(interval)
    }

    return () => clearInterval(interval)
  }, [startTime, isBusy])

  return (
    <div className="modelOutput">
      <div className={c('outputRendering', {flipped: showSource})}>
        {outputMode !== 'image' && (
          <div className="back">
            <CodeEditor
              value={outputData ?? ''}
              onChange={newCode => updateOutputCode(roundId, id, newCode)}
              language={modes[outputMode].syntax}
            />
          </div>
        )}

        <div className="front">
          {gotError && (
            <div className="error">
              <p>
                <span className="icon">error</span>
              </p>
              <p>Gagal merespon</p>
            </div>
          )}

          {isBusy && (
            <div className="loader">
              <span className="icon">hourglass</span>
            </div>
          )}

          {outputData && <Renderer mode={outputMode} code={outputData} />}
        </div>
      </div>

      <div className="modelInfo">
        <div className="modelName">
          <div>
            {models[model].version} {models[model].name}
          </div>
          {(time || totalTime) > 0 && (
            <div className="timer">
              {((isBusy ? time : totalTime) / 1000).toFixed(2)}s
            </div>
          )}
        </div>

        <div className={c('outputActions', {active: outputData})}>
          {codeIsEdited && (
            <button
              className="iconButton"
              onClick={() => resetOutputCode(roundId, id)}
            >
              <span className="icon">restart_alt</span>
              <span className="tooltip">Reset kode</span>
            </button>
          )}

          {outputMode !== 'image' && (
            <button
              className="iconButton"
              onClick={() => setShowSource(!showSource)}
            >
              <span className="icon">{showSource ? 'visibility' : 'code'}</span>
              <span className="tooltip">
                Lihat {showSource ? 'hasil render' : 'kode sumber'}
              </span>
            </button>
          )}

          <button className="iconButton" onClick={copySource}>
            <span className="icon">content_copy</span>
            <span className="tooltip">
              {copied
                ? 'Tersalin!'
                : outputMode === 'image'
                  ? 'Salin gambar'
                  : 'Salin kode sumber'}
            </span>
          </button>
        </div>
      </div>
    </div>
  )
}

export default memo(ModelOutput)
