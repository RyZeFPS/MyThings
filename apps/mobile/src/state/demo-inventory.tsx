import AsyncStorage from "@react-native-async-storage/async-storage";
import { demoItems } from "@mythings/demo-data";
import { PERSONAL_SPACE_ID, type Item } from "@mythings/domain";
import { inputToItem, type CreateItemInput } from "@mythings/schemas";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

import {
  mergeStoredItems,
  parseStoredItems,
  serializeStoredItems,
} from "./demo-inventory-codec";

export const MOBILE_LOCAL_ITEMS_KEY = "mythings.demo.personal-items.v1";

interface DemoInventoryContextValue {
  readonly items: readonly Item[];
  readonly addManualItem: (input: CreateItemInput) => Item;
  readonly resetDemo: () => void;
}

const DemoInventoryContext = createContext<DemoInventoryContextValue | undefined>(
  undefined,
);

export function DemoInventoryProvider({ children }: { readonly children: ReactNode }) {
  const [items, setItems] = useState<readonly Item[]>(demoItems);
  const sequence = useRef(0);
  const localItems = useRef<readonly Item[]>([]);
  const storageGeneration = useRef(0);
  const writeQueue = useRef<Promise<void>>(Promise.resolve());

  const combineWithDemoItems = useCallback((storedItems: readonly Item[]): Item[] => {
    const storedIds = new Set(storedItems.map((item) => item.id));
    return [...storedItems, ...demoItems.filter((item) => !storedIds.has(item.id))];
  }, []);

  const enqueueStorageWrite = useCallback((operation: () => Promise<void>): void => {
    writeQueue.current = writeQueue.current
      .then(operation, operation)
      .catch(() => undefined);
  }, []);

  useEffect(() => {
    let active = true;
    const generationAtStart = storageGeneration.current;

    void AsyncStorage.getItem(MOBILE_LOCAL_ITEMS_KEY)
      .then((stored) => {
        if (!active || generationAtStart !== storageGeneration.current) return;

        const hydratedItems = mergeStoredItems(
          localItems.current,
          parseStoredItems(stored),
        );
        localItems.current = hydratedItems;
        setItems(combineWithDemoItems(hydratedItems));
        enqueueStorageWrite(() =>
          AsyncStorage.setItem(
            MOBILE_LOCAL_ITEMS_KEY,
            serializeStoredItems(hydratedItems),
          ),
        );
      })
      .catch(() => undefined);

    return () => {
      active = false;
    };
  }, [combineWithDemoItems, enqueueStorageWrite]);

  const addManualItem = useCallback(
    (input: CreateItemInput): Item => {
      sequence.current += 1;
      const item = inputToItem(input, {
        id: `demo-item-${Date.now()}-${sequence.current}`,
        spaceId: PERSONAL_SPACE_ID,
      });

      const nextLocalItems = mergeStoredItems([item], localItems.current);
      localItems.current = nextLocalItems;
      setItems(combineWithDemoItems(nextLocalItems));
      enqueueStorageWrite(() =>
        AsyncStorage.setItem(
          MOBILE_LOCAL_ITEMS_KEY,
          serializeStoredItems(nextLocalItems),
        ),
      );
      return item;
    },
    [combineWithDemoItems, enqueueStorageWrite],
  );

  const resetDemo = useCallback(() => {
    sequence.current = 0;
    storageGeneration.current += 1;
    localItems.current = [];
    setItems(demoItems);
    enqueueStorageWrite(() => AsyncStorage.removeItem(MOBILE_LOCAL_ITEMS_KEY));
  }, [enqueueStorageWrite]);

  const value = useMemo(
    () => ({
      items,
      addManualItem,
      resetDemo,
    }),
    [addManualItem, items, resetDemo],
  );

  return (
    <DemoInventoryContext.Provider value={value}>
      {children}
    </DemoInventoryContext.Provider>
  );
}

export function useDemoInventory(): DemoInventoryContextValue {
  const context = useContext(DemoInventoryContext);

  if (context === undefined) {
    throw new Error("useDemoInventory must be used inside DemoInventoryProvider.");
  }

  return context;
}
