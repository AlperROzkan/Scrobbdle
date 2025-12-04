import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/tagdle')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/tagdle"!</div>
}
