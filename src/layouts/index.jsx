import { Head } from "minista/head";

export const metadata = {
  title: "Layout Title",
};

export default function (props) {
  return (
    <>
      <Head
        htmlAttributes={{ lang: "en" }}
        bodyAttributes={{ class: "body-class" }}
      >
        <title>Index</title>
        <meta
          name='description'
          content='base'
          key='desc'
        />
        <meta
          name='description'
          content='override'
          key='desc'
        />
      </Head>
      <main className='content'>{props.children}</main>
    </>
  );
}
