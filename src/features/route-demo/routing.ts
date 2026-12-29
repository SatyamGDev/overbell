export type DeskId = 'sales' | 'service' | 'parts'
export type DeskInfo = { id: DeskId; name: string; first: string; backup: string; textBack: string }
export type Caller = { says: string; needs: DeskId }
export type RouteStep = { time: string; text: string }
export type Route = { desk: DeskInfo; steps: RouteStep[]; ending: 'answered' | 'texted' }

type Situation = { firstBusy: boolean; closed: boolean }

export function routeCall(caller: Caller, desks: DeskInfo[], { firstBusy, closed }: Situation): Route {
  const desk = desks.find((d) => d.id === caller.needs)
  if (!desk) throw new Error(`No desk set up for "${caller.needs}"`)

  const steps: RouteStep[] = [{ time: '0:00', text: `The caller says what they need. The call turns off for ${desk.name}.` }]

  if (closed) {
    steps.push(
      { time: '0:04', text: `${desk.name} is closed, so nobody's phone rings.` },
      { time: '0:06', text: desk.textBack },
    )
    return { desk, steps, ending: 'texted' }
  }
  if (firstBusy) {
    steps.push(
      { time: '0:04', text: `${desk.first} is on another call.` },
      { time: '0:05', text: `${desk.backup} rings straight away and picks up.` },
    )
  } else {
    steps.push({ time: '0:04', text: `${desk.first} rings, sees the reason for the call, and picks up.` })
  }
  return { desk, steps, ending: 'answered' }
}
