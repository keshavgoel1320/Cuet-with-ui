const content = `Question: What is the primary difference between a bond and a debenture in terms of their usage?

Options:

(a) Bonds are issued by companies, while debentures are issued by governments.

(b) Bonds are issued by governments, while debentures are issued by companies.

(c) Bonds are used for short-term financing, while debentures are used for long-term financing.

(d) Bonds and debentures are now used interchangeably, with no distinction in their usage.

Correct Answer: (d) Bonds and debentures are now used interchangeably, with no distinction in their usage.

Explanation: According to the provided context, the terms 'debentures' and 'Bonds' are now being used inter-changeably, with no distinction in their usage, as both are instruments of acknowledgement of debt.`;

const qMatch = content.match(/(?:\*\*)?(?:Question|Q):(?:\*\*)?\s*([\s\S]*?)(?=(?:\*\*)?(?:Options|Choices):(?:\*\*)?)/i);
const oMatch = content.match(/(?:\*\*)?(?:Options|Choices):(?:\*\*)?\s*([\s\S]*?)(?=(?:\*\*)?(?:Correct Answer|Answer):(?:\*\*)?)/i);
const cMatch = content.match(/(?:\*\*)?(?:Correct Answer|Answer):(?:\*\*)?\s*([\s\S]*?)(?=(?:\*\*)?Explanation:(?:\*\*)?|$)/i);
const eMatch = content.match(/(?:\*\*)?Explanation:(?:\*\*)?\s*([\s\S]*?)$/i);

console.log({
  qMatch: !!qMatch,
  oMatch: !!oMatch,
  cMatch: !!cMatch,
  eMatch: !!eMatch,
});

if (qMatch) console.log("Q:", qMatch[1].trim());
if (oMatch) {
  const optionsText = oMatch[1].trim();
  const optionLines = optionsText.split('\n').filter(l => l.trim().length > 0);
  console.log("OptLines:", optionLines.length);
}

if (cMatch) {
  const correctStr = cMatch[1].trim().toLowerCase();
  const correctMatch = correctStr.match(/^\(([a-d])\)/) || correctStr.match(/^([a-d])\./) || correctStr.match(/^([a-d])\b/);
  console.log("Correct Match:", !!correctMatch);
}

