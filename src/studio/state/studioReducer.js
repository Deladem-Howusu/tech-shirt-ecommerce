import { FRAME, getGarment, getPlacement } from "../data/garments";
import { GARMENT_COLORS } from "../data/colors";

export const emptyDesign = (garmentId = "tee", color = GARMENT_COLORS[0]) => ({
  id: null,
  name: "Untitled design",
  garmentId,
  color,
  elements: [],
});

export const initialState = {
  design: emptyDesign(),
  past: [],
  future: [],
  lastTag: null,
  selectedId: null,
  view: "front",
  placement: "center",
};

const HISTORY_LIMIT = 60;
const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

/**
 * Applies a design change and records it for undo. Changes sharing a `tag`
 * (one drag, one slider gesture) collapse into a single undo step until
 * a "settle" action arrives.
 */
function commit(state, design, { tag = null, ...rest } = {}) {
  const merge = tag !== null && tag === state.lastTag;
  return {
    ...state,
    ...rest,
    design,
    past: merge ? state.past : [...state.past, state.design].slice(-HISTORY_LIMIT),
    future: [],
    lastTag: tag,
  };
}

function travel(state, design, past, future) {
  const selected = design.elements.find((el) => el.id === state.selectedId);
  return {
    ...state,
    design,
    past,
    future,
    lastTag: null,
    selectedId: selected ? selected.id : null,
    view: selected ? selected.view : state.view,
  };
}

const withElements = (state, elements) => ({ ...state.design, elements });

/** Keeps artwork on the same spot of the body when the garment changes. */
function moveToGarment(element, from, to) {
  const anchor = { front: "center", back: "back", left: "leftSide", right: "rightSide" };
  const sleeve = { left: "leftSleeve", right: "rightSleeve" };
  const distance = (spot) => Math.hypot(spot.x - element.x, spot.y - element.y);
  let key = anchor[element.view];
  if (element.view === "front")
    key = ["center", "leftChest", "rightChest"].reduce((a, b) =>
      distance(from.spots[b]) < distance(from.spots[a]) ? b : a,
    );
  else if (
    sleeve[element.view] &&
    distance(from.spots[sleeve[element.view]]) < distance(from.spots[key])
  )
    key = sleeve[element.view];
  return {
    ...element,
    x: element.x + to.spots[key].x - from.spots[key].x,
    y: element.y + to.spots[key].y - from.spots[key].y,
  };
}

export function studioReducer(state, action) {
  const { design } = state;
  switch (action.type) {
    case "load":
      return { ...initialState, design: action.design };

    case "saved":
      return { ...state, design: { ...design, id: action.id, name: action.name } };

    case "reset":
      return commit(state, withElements(state, []), { selectedId: null });

    case "garment": {
      if (action.garmentId === design.garmentId) return state;
      const from = getGarment(design.garmentId);
      const to = getGarment(action.garmentId);
      return commit(state, {
        ...design,
        garmentId: to.id,
        elements: design.elements.map((el) => moveToGarment(el, from, to)),
      });
    }

    case "color":
      return commit(state, { ...design, color: action.color }, { tag: action.tag });

    case "view":
      return {
        ...state,
        view: action.view,
        placement: action.placement ?? state.placement,
        selectedId:
          design.elements.find((el) => el.id === state.selectedId)?.view ===
          action.view
            ? state.selectedId
            : null,
      };

    case "add":
      return commit(state, withElements(state, [...design.elements, action.element]), {
        selectedId: action.element.id,
        view: action.element.view,
      });

    case "patch": {
      const patch = { ...action.patch };
      if ("x" in patch) patch.x = clamp(patch.x, 0, FRAME.width);
      if ("y" in patch) patch.y = clamp(patch.y, 0, FRAME.height);
      return commit(
        state,
        withElements(
          state,
          design.elements.map((el) =>
            el.id === action.id ? { ...el, ...patch } : el,
          ),
        ),
        { tag: action.tag },
      );
    }

    case "place":
      return commit(
        state,
        withElements(
          state,
          design.elements.map((el) =>
            el.id === action.id ? { ...el, ...action.patch } : el,
          ),
        ),
        {
          view: getPlacement(action.placement).view,
          placement: action.placement,
        },
      );

    case "remove":
      return commit(
        state,
        withElements(state, design.elements.filter((el) => el.id !== action.id)),
        { selectedId: state.selectedId === action.id ? null : state.selectedId },
      );

    case "reorder": {
      // Layers only stack against others on the same view.
      const elements = [...design.elements];
      const from = elements.findIndex((el) => el.id === action.id);
      let to = from + action.direction;
      while (elements[to] && elements[to].view !== elements[from].view)
        to += action.direction;
      if (from < 0 || !elements[to]) return state;
      [elements[from], elements[to]] = [elements[to], elements[from]];
      return commit(state, withElements(state, elements));
    }

    case "select": {
      const element = design.elements.find((el) => el.id === action.id);
      return {
        ...state,
        selectedId: element?.id ?? null,
        view: element?.view ?? state.view,
        lastTag: null,
      };
    }

    case "settle":
      return state.lastTag === null ? state : { ...state, lastTag: null };

    case "undo":
      return state.past.length
        ? travel(state, state.past.at(-1), state.past.slice(0, -1), [design, ...state.future])
        : state;

    case "redo":
      return state.future.length
        ? travel(state, state.future[0], [...state.past, design], state.future.slice(1))
        : state;

    default:
      return state;
  }
}
