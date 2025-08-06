/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
export default {
  lite: {
    name: 'Flash-Lite',
    version: '2.5',
    modelString: 'gemini-2.5-flash-lite',
    shortName: 'Lite',
    thinkingCapable: false,
    thinking: false
  },
  flash: {
    name: 'Flash (Tanpa Berpikir)',
    version: '2.5',
    modelString: 'gemini-2.5-flash',
    shortName: 'Flash',
    thinkingCapable: true,
    thinking: false
  },
  flashThinking: {
    name: 'Flash (Dengan Berpikir)',
    version: '2.5',
    modelString: 'gemini-2.5-flash',
    shortName: 'Flash',
    thinkingCapable: true,
    thinking: true
  },
  pro: {
    name: 'Pro (Tanpa Berpikir)',
    version: '2.5',
    modelString: 'gemini-2.5-pro',
    shortName: 'Pro',
    thinkingCapable: true,
    thinking: false
  },
  proThinking: {
    name: 'Pro (Dengan Berpikir)',
    version: '2.5',
    modelString: 'gemini-2.5-pro',
    shortName: 'Pro',
    thinkingCapable: true,
    thinking: true
  },
  flashImage: {
    name: 'Flash Image',
    version: '2.0',
    modelString: 'gemini-2.0-flash-preview-image-generation',
    shortName: 'Flash Image',
    thinkingCapable: false,
    thinking: false,
    imageOutput: true
  }
}