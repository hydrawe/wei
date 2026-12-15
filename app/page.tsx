"use client"

import { ArabicTranscriber } from "@/components/arabic-transcriber"
import { CjkTranscriber } from "@/components/cjk-transcriber"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  transcribeJapanese,
  transcribeJapaneseLatin,
  transcribeJapaneseIpa,
  japaneseIpa,
  japaneseKeyboardRows,
  japanesePhrases,
  japaneseReference,
  japaneseReferenceRows,
} from "@/lib/japanese-mapping"
import { transcribeJapaneseWithKanji, toKanaReading } from "@/lib/japanese-kanji"
import {
  transcribeFrench, transcribeFrenchLatin, transcribeFrenchIpa, frenchKeyboardRows, frenchPhrases, frenchReference,
} from "@/lib/european-mapping"

export default function Home() {
  return (
    <main className="min-h-screen py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold tracking-tight mb-2">Wei Transliteration</h1>
        </div>

        <Tabs defaultValue="arabic" className="w-full">
          <TabsList className="mb-6 grid h-auto w-full grid-cols-2 gap-1 p-1 sm:grid-cols-3 lg:grid-cols-3">
            <TabsTrigger className="min-h-9 px-2 text-xs sm:text-sm" value="arabic">Arabic</TabsTrigger>
            <TabsTrigger className="min-h-9 px-2 text-xs sm:text-sm" value="japanese">Japanese</TabsTrigger>
            <TabsTrigger className="min-h-9 px-2 text-xs sm:text-sm" value="french">French</TabsTrigger>
          </TabsList>

          <TabsContent value="arabic">
            <ArabicTranscriber />
          </TabsContent>

          <TabsContent value="japanese">
            <CjkTranscriber
              scriptName="Japanese"
              langCode="ja"
              toLatin={transcribeJapanese}
              toLatinAsync={transcribeJapaneseWithKanji}
              toScript={transcribeJapaneseLatin}
              toIpa={transcribeJapaneseIpa}
              toPhoneticScriptAsync={toKanaReading}
              ipaMap={japaneseIpa}
              keyboardRows={japaneseKeyboardRows}
              keyboardColumns={5}
              keyboardCase={{
                lowerCount: 6,
                lowerLabel: "Hiragana (lowercase)",
                upperLabel: "Katakana (uppercase)",
                note: "The keyboard shows hiragana by default. Tap Caps to switch to katakana — uppercase codes produce katakana, lowercase codes produce hiragana.",
              }}
              phrases={japanesePhrases}
              reference={japaneseReference}
              referenceRows={japaneseReferenceRows}
              referenceTitle="Japanese Kana Reference"
              scriptPlaceholder="ここに日本語を入力してください..."
            />
          </TabsContent>

          <TabsContent value="french"><CjkTranscriber scriptName="French" langCode="fr" toLatin={transcribeFrench} toScript={transcribeFrenchLatin} toIpa={transcribeFrenchIpa} keyboardRows={frenchKeyboardRows} phrases={frenchPhrases} reference={frenchReference} referenceTitle="French Alphabet Reference" scriptPlaceholder="Saisissez du texte français ici..." /></TabsContent>

        </Tabs>
      </div>
    </main>
  )
}
