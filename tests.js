import { inspect, SAMPLE, BROKEN } from './checker.js';
const good = JSON.parse(SAMPLE);
const cases = [
  ["valid", SAMPLE, true], ["dangling reference", BROKEN, false],
  ["invalid JSON", "{", false], ["null root", "null", false],
  ["empty evidence", JSON.stringify({...good,evidence:[]}), false],
  ["missing claims", JSON.stringify({evidence:good.evidence}), false],
  ["duplicate ID", JSON.stringify({...good,evidence:[...good.evidence,...good.evidence]}), false],
  ["duplicate reference", JSON.stringify({...good,claims:[{text:"x",evidenceIds:["demo-1","demo-1"]}]}), false],
  ["invalid reference type", JSON.stringify({...good,claims:[{text:"x",evidenceIds:[12]}]}), false],
  ["blank evidence", JSON.stringify({...good,evidence:[{id:"demo-1",text:" "}]}), false],
  ["oversized", " ".repeat(20001), false],
  ["non-object claim", JSON.stringify({...good,claims:[null]}), false],
  ["prototype-looking reference", JSON.stringify({...good,claims:[{text:"x",evidenceIds:["__proto__"]}]}), false],
  ["empty references", JSON.stringify({...good,claims:[{text:"x",evidenceIds:[]}]}), false],
  ["invalid evidence ID", JSON.stringify({...good,evidence:[{id:"a b",text:"x"}]}), false]
];
for(const [name, input, expected] of cases) {
  const actual=inspect(input).ok;
  if(actual!==expected) throw new Error(name+" failed");
  console.log("PASS",name);
}
console.log(cases.length+" synthetic tests passed.");
