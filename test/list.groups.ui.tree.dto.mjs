import { describe, it } from "vitest";
import { expect } from "chai";
import ListGroupsUITreeDTO from "../src/elements/list/select/dto/list.groups.ui.tree.dto.js";

const variant = (valueId, groupId) => ({
    id: valueId,
    title: `${valueId}`,
    value: { valueId, groupId },
});

// groups without variants
const DUMMY_LIST_1 = [{ id: 13 }, { id: 14 }, { id: 15 }];

// groups with variants (selector items)
const DUMMY_LIST_2 = () => [
    { id: 13, description: { values: [variant(131, 13)] } },
    { id: 14, description: { values: [variant(141, 14), variant(142, 14)] } },
    { id: 15, description: { values: [variant(151, 15), variant(152, 15)] } },
];

describe("ListGroupsUITreeDTO", function () {
    describe("sublimeValue", function () {
        it("converts legacy {group, id} shape", function () {
            expect(ListGroupsUITreeDTO.sublimeValue({ group: 1, id: 2 })).to.be.deep.equal({
                groupId: 1,
                valueId: 2,
            });
        });
        it("passes through {groupId, valueId} shape", function () {
            expect(
                ListGroupsUITreeDTO.sublimeValue({ groupId: 13, valueId: 131 })
            ).to.be.deep.equal({ groupId: 13, valueId: 131 });
        });
        it("handles mixed shapes", function () {
            expect(
                ListGroupsUITreeDTO.sublimeValue({ group: 13, valueId: 131 })
            ).to.be.deep.equal({ groupId: 13, valueId: 131 });
        });
    });

    describe("getSelectorGroupIndex", function () {
        it("returns undefined for empty list", function () {
            expect(ListGroupsUITreeDTO.getSelectorGroupIndex([], 13)).to.be.undefined;
        });
        it("returns undefined for missing group", function () {
            expect(ListGroupsUITreeDTO.getSelectorGroupIndex(DUMMY_LIST_1, 99)).to.be.undefined;
        });
        it("returns index of first group", function () {
            expect(ListGroupsUITreeDTO.getSelectorGroupIndex(DUMMY_LIST_1, 13)).to.be.equal(0);
        });
        it("returns index of last group", function () {
            expect(ListGroupsUITreeDTO.getSelectorGroupIndex(DUMMY_LIST_1, 15)).to.be.equal(2);
        });
        it("compares strictly (string id does not match number)", function () {
            expect(ListGroupsUITreeDTO.getSelectorGroupIndex(DUMMY_LIST_1, "14")).to.be.undefined;
        });
    });

    describe("getSelectorGroup", function () {
        it("returns group by index", function () {
            expect(ListGroupsUITreeDTO.getSelectorGroup(DUMMY_LIST_1, 1)).to.be.equal(
                DUMMY_LIST_1[1]
            );
        });
        it("returns undefined for out of range index", function () {
            expect(ListGroupsUITreeDTO.getSelectorGroup(DUMMY_LIST_1, 99)).to.be.undefined;
        });
    });

    describe("selectorGroupHasVariants", function () {
        it("returns true for group with variants", function () {
            expect(ListGroupsUITreeDTO.selectorGroupHasVariants(DUMMY_LIST_2()[0])).to.be.equal(
                true
            );
        });
        it("returns false for group without description", function () {
            expect(ListGroupsUITreeDTO.selectorGroupHasVariants({ id: 13 })).to.not.be.ok;
        });
        it("returns false for group without values array", function () {
            expect(
                ListGroupsUITreeDTO.selectorGroupHasVariants({ id: 13, description: {} })
            ).to.be.equal(false);
        });
    });

    describe("getSelectorGroupVariants", function () {
        it("returns description.values", function () {
            expect(ListGroupsUITreeDTO.getSelectorGroupVariants(DUMMY_LIST_2()[1])).to.be.deep.equal(
                [variant(141, 14), variant(142, 14)]
            );
        });
    });

    describe("compareSelectorGroupValueIdWith", function () {
        it("matches item with specified valueId", function () {
            const predicate = ListGroupsUITreeDTO.compareSelectorGroupValueIdWith(131);
            expect(predicate(variant(131, 13))).to.be.equal(true);
            expect(predicate(variant(141, 14))).to.be.equal(false);
        });
        it("is undefined-safe", function () {
            const predicate = ListGroupsUITreeDTO.compareSelectorGroupValueIdWith(131);
            expect(predicate(undefined)).to.be.equal(false);
        });
    });

    describe("convertVariant", function () {
        it("builds selector item from variant", function () {
            expect(ListGroupsUITreeDTO.convertVariant({ id: 131, title: "t" }, 13)).to.be.deep.equal({
                id: 131,
                title: "t",
                value: { valueId: 131, groupId: 13 },
            });
        });
    });

    describe("convertVariantsGroup", function () {
        it("builds selector group from variants group", function () {
            const group = {
                id: 13,
                title: "Group 13",
                image: "img.png",
                variants: [{ id: 131, title: "a" }, { id: 132, title: "b" }],
            };
            expect(ListGroupsUITreeDTO.convertVariantsGroup(group)).to.be.deep.equal({
                id: 13,
                title: "Group 13",
                image: "img.png",
                description: {
                    values: [
                        { id: 131, title: "a", value: { valueId: 131, groupId: 13 } },
                        { id: 132, title: "b", value: { valueId: 132, groupId: 13 } },
                    ],
                },
            });
        });
        it("handles group without image", function () {
            const group = { id: 13, title: "Group 13", variants: [] };
            const converted = ListGroupsUITreeDTO.convertVariantsGroup(group);
            expect(converted.id).to.be.equal(13);
            expect(converted.description.values).to.be.deep.equal([]);
        });
    });

    describe("buildSelectorItemsFromVariants", function () {
        it("converts all groups", function () {
            const groups = [
                { id: 13, title: "A", image: "a.png", variants: [{ id: 131, title: "t" }] },
                { id: 14, title: "B", variants: [{ id: 141 }, { id: 142 }] },
            ];
            const items = ListGroupsUITreeDTO.buildSelectorItemsFromVariants(groups);
            expect(items).to.be.deep.equal([
                {
                    id: 13,
                    title: "A",
                    image: "a.png",
                    description: { values: [{ id: 131, title: "t", value: { valueId: 131, groupId: 13 } }] },
                },
                {
                    id: 14,
                    title: "B",
                    image: undefined,
                    description: {
                        values: [
                            { id: 141, title: undefined, value: { valueId: 141, groupId: 14 } },
                            { id: 142, title: undefined, value: { valueId: 142, groupId: 14 } },
                        ],
                    },
                },
            ]);
        });
    });

    describe("getSelectorItemIndex", function () {
        it("returns undefined for empty list", function () {
            expect(ListGroupsUITreeDTO.getSelectorItemIndex([], undefined, undefined)).to.be.undefined;
        });
        it("returns undefined for group without variants", function () {
            expect(ListGroupsUITreeDTO.getSelectorItemIndex(DUMMY_LIST_1, 0, 131)).to.be.undefined;
        });
        it("returns index of found item", function () {
            expect(ListGroupsUITreeDTO.getSelectorItemIndex(DUMMY_LIST_2(), 0, 131)).to.be.equal(0);
            expect(ListGroupsUITreeDTO.getSelectorItemIndex(DUMMY_LIST_2(), 1, 142)).to.be.equal(1);
        });
        it("returns undefined for missing valueId", function () {
            expect(ListGroupsUITreeDTO.getSelectorItemIndex(DUMMY_LIST_2(), 0, 132)).to.be.undefined;
        });
    });

    describe("getSelectorItemIndexes", function () {
        it("returns undefined for empty list", function () {
            expect(
                ListGroupsUITreeDTO.getSelectorItemIndexes([], undefined, undefined)
            ).to.be.undefined;
        });
        it("returns undefined for missing group", function () {
            expect(ListGroupsUITreeDTO.getSelectorItemIndexes(DUMMY_LIST_2(), 99, 131)).to.be.undefined;
        });
        it("returns undefined for missing valueId", function () {
            expect(ListGroupsUITreeDTO.getSelectorItemIndexes(DUMMY_LIST_2(), 13, 132)).to.be.undefined;
        });
        it("returns indexes for found item", function () {
            expect(ListGroupsUITreeDTO.getSelectorItemIndexes(DUMMY_LIST_2(), 13, 131)).to.be.deep.equal({
                groupIndex: 0,
                itemIndex: 0,
            });
            expect(ListGroupsUITreeDTO.getSelectorItemIndexes(DUMMY_LIST_2(), 15, 152)).to.be.deep.equal({
                groupIndex: 2,
                itemIndex: 1,
            });
        });
    });

    describe("getSelectorItem", function () {
        it("returns undefined for empty list", function () {
            expect(
                ListGroupsUITreeDTO.getSelectorItem([], { groupId: 13, valueId: 131 })
            ).to.be.undefined;
        });
        it("returns undefined for missing item", function () {
            expect(
                ListGroupsUITreeDTO.getSelectorItem(DUMMY_LIST_2(), { groupId: 13, valueId: 132 })
            ).to.be.undefined;
        });
        it("returns selector item for found ids", function () {
            expect(
                ListGroupsUITreeDTO.getSelectorItem(DUMMY_LIST_2(), { groupId: 14, valueId: 142 })
            ).to.be.deep.equal(variant(142, 14));
        });
    });

    describe("getDefaultSelectorItemSublime", function () {
        it("returns undefined for empty list", function () {
            expect(ListGroupsUITreeDTO.getDefaultSelectorItemSublime([])).to.be.undefined;
            expect(ListGroupsUITreeDTO.getDefaultSelectorItemSublime()).to.be.undefined;
        });
        it("returns undefined when first group has no variants", function () {
            expect(ListGroupsUITreeDTO.getDefaultSelectorItemSublime(DUMMY_LIST_1)).to.be.undefined;
        });
        it("returns ids of first item", function () {
            expect(ListGroupsUITreeDTO.getDefaultSelectorItemSublime(DUMMY_LIST_2())).to.be.deep.equal({
                groupId: 13,
                valueId: 131,
            });
        });
    });

    describe("updateSelectorItem", function () {
        it("applies itemProps to found item", function () {
            const items = DUMMY_LIST_2();
            ListGroupsUITreeDTO.updateSelectorItem(
                items,
                { groupId: 13, valueId: 131 },
                { class: "has-background-success" }
            );
            expect(items[0].description.values[0].class).to.be.equal("has-background-success");
        });
        it("does nothing for missing item", function () {
            const items = DUMMY_LIST_2();
            const before = JSON.stringify(items);
            ListGroupsUITreeDTO.updateSelectorItem(
                items,
                { groupId: 99, valueId: 131 },
                { class: "x" }
            );
            expect(JSON.stringify(items)).to.be.equal(before);
        });
    });

    describe("uiOn / uiOff", function () {
        it("uiOn applies success class", function () {
            const items = DUMMY_LIST_2();
            ListGroupsUITreeDTO.uiOn(items, { groupId: 14, valueId: 141 });
            expect(items[1].description.values[0].class).to.be.equal("has-background-success");
            expect(items[1].description.values[1].class).to.be.undefined;
        });
        it("uiOff resets class", function () {
            const items = DUMMY_LIST_2();
            ListGroupsUITreeDTO.uiOn(items, { groupId: 14, valueId: 141 });
            ListGroupsUITreeDTO.uiOff(items, { groupId: 14, valueId: 141 });
            expect(items[1].description.values[0].class).to.be.equal("");
        });
        it("ignores missing item", function () {
            const items = DUMMY_LIST_2();
            ListGroupsUITreeDTO.uiOn(items, { groupId: 99, valueId: 131 });
            expect(items[0].description.values[0].class).to.be.undefined;
        });
    });

    describe("syncUIWithValue", function () {
        it("turns on items in value and off others", function () {
            const items = DUMMY_LIST_2();
            const itemInValue = ({ groupId, valueId }) =>
                (groupId === 13 && valueId === 131) || (groupId === 15 && valueId === 152);
            const result = ListGroupsUITreeDTO.syncUIWithValue(items, itemInValue);
            expect(result).to.be.equal(items);
            expect(items[0].description.values[0].class).to.be.equal("has-background-success");
            expect(items[2].description.values[1].class).to.be.equal("has-background-success");
            expect(items[1].description.values[0].class).to.be.equal("");
            expect(items[2].description.values[0].class).to.be.equal("");
        });
    });
});
