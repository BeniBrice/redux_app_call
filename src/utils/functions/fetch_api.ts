import z, * as zod from "zod";

interface props<T> {
  url: string;
  limit: string;
  currentPage: string | number;
  extraParameter?: string;
  extraParameterName?: string;
  schema: zod.ZodSchema<T>;
}

export interface returnType<T> {
  totalPages: number;
  result: Array<T>;
}

async function getDataWithPagination<T>({
  url,
  limit,
  currentPage,
  extraParameterName,
  extraParameter,
  schema,
}: props<T>): Promise<returnType<T>> {
  //creae a new paramater object
  const params = new URLSearchParams();
  if (extraParameter && extraParameterName)
    params.append(extraParameterName, extraParameter.toString());

  params.append("_limit", limit);
  params.append("_page", currentPage.toString());

  const res = await fetch(`${url}?${params.toString()}`);
  if (!res.ok) throw "Error while geting data";
  const data = await res.json();
  //Add res reponse error if you want

  const totalCount = res.headers.get("X-Total-Count");
  const totalPages = totalCount ? Math.ceil(Number(totalCount) / 5) : 1;

  const results = z.array(schema).parse(data);

  console.log("totalPages", totalPages);
  return { totalPages: totalPages, result: results };
}

export default getDataWithPagination;
