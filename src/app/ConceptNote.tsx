import { author } from './author'

export function ConceptNote() {
  return (
    <p>
      Concept project. Overbell is not a real company.
      {author.name && <> Built by {author.link ? <a href={author.link} className="font-semibold underline underline-offset-4">{author.name}</a> : author.name}.</>}
    </p>
  )
}
