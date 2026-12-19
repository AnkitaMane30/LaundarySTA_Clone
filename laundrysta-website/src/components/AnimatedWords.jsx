import { cloneElement, isValidElement } from 'react'

export default function AnimatedWords({ children }) {
  let wordIndex = 0
  let elementIndex = 0

  const animateWords = (node) => {
    if (typeof node === 'string') {
      return node.split(/(\s+)/).map((part) => {
        if (!part || /^\s+$/.test(part)) return part

        const index = wordIndex++
        return (
          <span
            key={`word-${index}`}
            className="animated-word"
            style={{ animationDelay: `${index * 85}ms` }}
          >
            {part}
          </span>
        )
      })
    }

    if (Array.isArray(node)) return node.map(animateWords)
    if (isValidElement(node) && node.props.children) {
      const key = node.key ?? `element-${elementIndex++}`
      return cloneElement(node, { key }, animateWords(node.props.children))
    }

    return node
  }

  return <>{animateWords(children)}</>
}
