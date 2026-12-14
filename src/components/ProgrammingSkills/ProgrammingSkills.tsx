import {
  Combobox,
  ComboboxContent,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox"

import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockHeader,
  CodeBlockLine,
  CodeBlockTitle,
} from "@/components/ui/code-block"

import { useHighlightedCode } from "@/hooks/use-highlighted-code";

import { FileCodeIcon } from "lucide-react";
import { useState, useEffect } from "react";

function ProgrammingSkills() {
    const [programmingLang, setProgrammingLang] = useState<string>("c");
    const [code, setCode] = useState('printf("Hello, World!\\n");');

    const programmingLangs = ['c', 'python', 'java', 'c#', 'html', 'js']

    useEffect(
        () => {
            console.log(programmingLang);
            if (programmingLang === 'c') setCode('printf("Hello, World!\\n");');
            else if (programmingLang === 'python') setCode("print('Hello, World!')");
            else if (programmingLang === 'java') setCode('System.out.println("Hello, World!");');
            else if (programmingLang === 'c#') setCode('Console.WriteLine("Hello, World!");');
            else if (programmingLang === 'html') setCode('<p>Hello, World!</p>');
            else if (programmingLang === 'js') setCode("console.log('Hello, World!');");
        },
        [programmingLang]
    )

    const lines = useHighlightedCode(code, programmingLang);

    return (
        <div className="flex flex-col gap-1 w-full">
            <Combobox items={programmingLangs} value={programmingLang} onValueChange={(value) => setProgrammingLang(value ?? "")}>
                <ComboboxInput className="rounded-sm rounded-b-none border ring" />
                <ComboboxContent>
                    <ComboboxList>
                        {
                            (opt) => 
                                <ComboboxItem key={opt} value={opt}>
                                    {opt}
                                </ComboboxItem>
                        }
                    </ComboboxList>
                </ComboboxContent>
            </Combobox>
            <CodeBlock className="rounded-sm rounded-t-none">
                <CodeBlockHeader>
                <CodeBlockTitle className="flex flex-row items-center">
                    <FileCodeIcon />
                    Hello, World!
                </CodeBlockTitle>
                    <CodeBlockActions>
                        <CodeBlockCopyButton value={code} />
                    </CodeBlockActions>
                </CodeBlockHeader>
                <CodeBlockContent wrap={true} lineNumbers>
                    {lines.map((line, index) => (
                        <CodeBlockLine
                        key={index}
                        variant={index >= 5 && index <= 9 ? "highlighted" : "default"}
                        >
                            {line}
                        </CodeBlockLine>
                    ))}
                </CodeBlockContent>
            </CodeBlock>
        </div>
    );
}

export default ProgrammingSkills