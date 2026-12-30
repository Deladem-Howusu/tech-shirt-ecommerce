import { useEffect, useMemo, useReducer } from "react";
import { toast } from "sonner";
import { defaultPlacementFor, getPlacement } from "../data/garments";
import { prepareArtwork } from "../engine/artwork";
import { saveDraft } from "../services/designStorage";
import { readArtworkFile } from "../services/imageUpload";
import {
  createArtwork,
  createId,
  createImage,
  createText,
  fitToPlacement,
} from "./elements";
import { StudioContext } from "./studioContext";
import { initialState, studioReducer } from "./studioReducer";

export default function StudioProvider({ initialDesign, children }) {
  const [state, dispatch] = useReducer(studioReducer, {
    ...initialState,
    design: initialDesign,
  });
  const { design, view, placement, selectedId } = state;
  const selected = design.elements.find((el) => el.id === selectedId) ?? null;

  useEffect(() => {
    const timer = setTimeout(() => {
      saveDraft(design).catch((error) =>
        toast.warning(error.message, { id: "draft" }),
      );
    }, 700);
    return () => clearTimeout(timer);
  }, [design]);

  const actions = useMemo(() => {
    // New elements land on the chosen placement, or this view's default one.
    const target =
      getPlacement(placement)?.view === view
        ? placement
        : defaultPlacementFor(view);

    const add = async (element, at) => {
      await prepareArtwork([element]);
      const placed = {
        ...element,
        ...fitToPlacement(element, design.garmentId, target, {
          grow: element.type !== "text",
        }),
        ...at,
      };
      dispatch({ type: "add", element: placed });
    };

    return {
      addText: (preset) => add(createText(design, preset)),
      addArtwork: (assetId, at) => add(createArtwork(design, assetId), at),
      addFile: async (file, at) => {
        try {
          const image = await readArtworkFile(file);
          await add(createImage(image), at);
          if (image.lowResolution)
            toast.warning("This image is small and may print soft. Try a larger file if you have one.");
          else toast.success("Artwork added");
        } catch (error) {
          toast.error(error.message);
        }
      },
      clearAll: () => {
        dispatch({ type: "reset" });
        toast("Garment cleared", {
          action: { label: "Undo", onClick: () => dispatch({ type: "undo" }) },
        });
      },
      duplicate: (element) =>
        dispatch({
          type: "add",
          element: {
            ...element,
            id: createId(),
            x: element.x + 28,
            y: element.y + 28,
          },
        }),
      place: (element, placementId) =>
        dispatch({
          type: "place",
          id: element.id,
          placement: placementId,
          patch: fitToPlacement(element, design.garmentId, placementId),
        }),
    };
  }, [design, view, placement]);

  const value = useMemo(
    () => ({ state, design, view, selected, dispatch, ...actions }),
    [state, design, view, selected, actions],
  );

  return (
    <StudioContext.Provider value={value}>{children}</StudioContext.Provider>
  );
}
