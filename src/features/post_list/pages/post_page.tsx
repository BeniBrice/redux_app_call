import { useEffect, useRef, useState } from "react";
import PostCart from "../components/post_card";
import { useAppDispatch, useAppSelector } from "../../../app/hooks";
import { selectPost } from "../redux/post_selector";
import { fetchPost } from "../redux/post_slicer";

function PostSection() {
  const postState = useAppSelector(selectPost);
  const dispatch = useAppDispatch();

  const [currentPage, setCurrentPage] = useState<number>(1);

  const pageCache = useRef<Record<number, typeof postState.postData.postData>>(
    {}
  );

  useEffect(() => {
    const shouldFetch =
      postState.postData.postData.length === 0 ||
      !pageCache.current[currentPage];

    if (!shouldFetch) return;

    dispatch(fetchPost({ currentPage: currentPage.toString() }))
      .unwrap()
      .then((res) => {
        // mettre en cache la page
        pageCache.current[currentPage] = res.result;
      });
  }, [dispatch, currentPage, postState.postData.postData.length]);
  const totalPages = postState.postData.totalPages;
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  const postsToShow =
    pageCache.current[currentPage] ?? postState.postData.postData;

  if (postState.isLoading)
    return (
      <div className="flex justify-center items-center pt-10">
        <p>Is Loading posts .......</p>
      </div>
    );

  if (postState.hasError)
    return (
      <div className="flex justify-center items-center pt-10">
        <p>Error while getting post {postState.error}</p>
      </div>
    );

  return (
    <section className="w-full p-10">
      <div className="flex flex-col gap-5 items-center justify-center">
        <div className="grid grid-cols-3 gap-5">
          {postsToShow.map((p) => (
            <PostCart key={p.id} post={p} />
          ))}
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-center space-x-2 mt-10">
          <button
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((p) => p - 1)}
            className={`px-3 py-1 rounded-md border ${
              currentPage === 1
                ? "text-gray-400 border-gray-300"
                : "text-blue-600 border-blue-400 hover:bg-blue-100"
            }`}
          >
            Précédent
          </button>

          {pages.map((page) => (
            <button
              key={page}
              onClick={() => setCurrentPage(page)}
              className={`px-3 py-1 rounded-md border transition ${
                currentPage === page
                  ? "bg-blue-600 text-white border-blue-600"
                  : "border-gray-300 text-gray-700 hover:bg-gray-100"
              }`}
            >
              {page}
            </button>
          ))}

          <button
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage((p) => p + 1)}
            className={`px-3 py-1 rounded-md border ${
              currentPage === totalPages
                ? "text-gray-400 border-gray-300"
                : "text-blue-600 border-blue-400 hover:bg-blue-100"
            }`}
          >
            Suivant
          </button>
        </div>
      </div>
    </section>
  );
}

export default PostSection;
