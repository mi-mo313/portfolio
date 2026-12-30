import { featureGroups } from "@/content/features";
import { Icon } from "./icons";

function Availability({ available, where }: { available: boolean; where: string }) {
  return (
    <td className="w-16 py-4 pl-2 text-center align-top sm:w-24">
      {available ? (
        <Icon name="check" className="mx-auto size-6 text-success" />
      ) : (
        <span aria-hidden="true" className="text-muted">
          –
        </span>
      )}
      <span className="sr-only">{available ? `On ${where}` : `Not on ${where}`}</span>
    </td>
  );
}

export function FeatureTable() {
  return (
    <div className="mt-10 grid gap-x-12 gap-y-12 lg:grid-cols-2">
      {featureGroups.map((group) => (
        <table key={group.title} className="h-fit w-full border-collapse text-left">
          <caption className="pb-3 text-left text-2xl font-bold tracking-tight">{group.title}</caption>
          <thead>
            <tr className="border-y border-line text-base text-muted">
              <th scope="col" className="py-2.5 font-medium">
                Feature
              </th>
              <th scope="col" className="py-2.5 pl-2 text-center font-medium">
                Web
              </th>
              <th scope="col" className="py-2.5 pl-2 text-center font-medium">
                Phone
              </th>
            </tr>
          </thead>
          <tbody>
            {group.features.map((feature) => (
              <tr key={feature.name} className="border-b border-line">
                <th scope="row" className="py-4 pr-2 font-bold">
                  {feature.name}
                  <span className="block text-base leading-snug font-normal text-muted">{feature.detail}</span>
                </th>
                <Availability available={feature.web} where="web" />
                <Availability available={feature.phone} where="phone" />
              </tr>
            ))}
          </tbody>
        </table>
      ))}
    </div>
  );
}
