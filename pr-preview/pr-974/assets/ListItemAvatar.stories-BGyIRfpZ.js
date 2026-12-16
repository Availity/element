import{j as t}from"./iframe-B384aPez.js";import{I as m}from"./index-BSgWfHIy.js";import{A as n}from"./index-C4P_g1a9.js";import{U as o,h as p}from"./index-eIAed0hV.js";import{G as a}from"./index-DzxUvaL6.js";import{T as d}from"./index-Ckw05yKP.js";import{L as s}from"./ListItemAvatar-DkUfGAOo.js";import{L as c,a as l}from"./ListItemText-D3tmMB_M.js";import{L as u}from"./ListItem-9XFQdbE0.js";import{L}from"./ListItemButton-BTxeXIfc.js";import"./preload-helper-PPVm8Dsz.js";import"./IconButton-Dckbvkm0.js";import"./memoTheme-CcMT2Bsm.js";import"./styled-BJ9zdqdj.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./generateUtilityClass-BtcU_pBl.js";import"./generateUtilityClasses-DDbjFgb8.js";import"./ButtonBase-DgeXloZi.js";import"./useTimeout-CtiSBrQy.js";import"./TransitionGroupContext-Byup8raJ.js";import"./useForkRef-DyLv1rkU.js";import"./useEventCallback-BADunhPx.js";import"./isFocusVisible-B8k4qzLc.js";import"./CircularProgress-BrPoROwM.js";import"./Tooltip-BpIyHHMH.js";import"./useTheme-ww1U2TY_.js";import"./useSlot-Byh22vPl.js";import"./mergeSlotProps-DrlQcDyE.js";import"./useControlled-BI7nF9xB.js";import"./getReactElementRef-CYknutzo.js";import"./Portal-DPDutv59.js";import"./utils-CYWGzmHR.js";import"./ownerDocument-DW-IO8s5.js";import"./useSlotProps-CTuL-zkT.js";import"./Button-DCvkBzCO.js";import"./index-Bum0lGnL.js";import"./index-CIf0fwmd.js";import"./___vite-browser-external_commonjs-proxy-nfWvPirE.js";import"./index-CY8VLdQ2.js";import"./Avatar-Dzcwms8t.js";import"./createSvgIcon-j9GN7y5f.js";import"./SvgIcon-BNDI0jxQ.js";import"./faCircleArrowRight-B9UHrVR2.js";import"./faUser-BPZKYm75.js";import"./Box-Bbz5TbDq.js";import"./Grid-CL3Td84G.js";import"./isMuiElement-DqgVtJFE.js";import"./styled-CMtRWN-Q.js";import"./Stack-CF1xKPh8.js";import"./Container-ChE1aILn.js";import"./Typography-DtKovb68.js";import"./List-06DRYawv.js";import"./ListItemText-BzD5IZJi.js";import"./listItemTextClasses-D_J2aVaO.js";import"./ListItem-DPf3hTPZ.js";import"./ListItemButton-D-3IIdAj.js";const It={title:"Components/List/ListItemAvatar",component:s,tags:["autodocs"],argTypes:{children:{control:!1}}},e={render:r=>t.jsx(s,{...r,children:t.jsx(n,{size:"m",children:t.jsx(o,{})})})},i={render:()=>t.jsxs(a,{container:!0,spacing:8,children:[t.jsxs(a,{size:{xs:12,sm:6},children:[t.jsx(d,{variant:"h6",component:"div",id:"users-default-spacing-header",children:"Default Spacing"}),t.jsx(c,{"aria-labelledby":"users-default-spacing-header",children:[0,1,2,3].map(r=>t.jsx(u,{disablePadding:!0,secondaryAction:t.jsx(m,{title:"message",children:t.jsx(p,{})}),children:t.jsxs(L,{children:[t.jsx(s,{children:t.jsx(n,{size:"m",children:t.jsx(o,{})})}),t.jsx(l,{primary:"List item",secondary:"Secondary"})]})},r))})]}),t.jsxs(a,{size:{xs:12,sm:6},children:[t.jsx(d,{variant:"h6",component:"div",id:"users-dense-spacing-header",children:"Dense Spacing"}),t.jsx(c,{dense:!0,"aria-labelledby":"users-dense-spacing-header",children:[4,5,6,7].map(r=>t.jsx(u,{disablePadding:!0,secondaryAction:t.jsx(m,{title:"message",children:t.jsx(p,{})}),children:t.jsxs(L,{children:[t.jsx(s,{children:t.jsx(n,{size:"m",children:t.jsx(o,{})})}),t.jsx(l,{primary:"List item",secondary:"Secondary"})]})},r))})]})]})};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  render: (args: ListItemAvatarProps) => <ListItemAvatar {...args}>
      <Avatar size="m">
        <UserIcon />
      </Avatar>
    </ListItemAvatar>
}`,...e.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: () => <Grid container spacing={8}>
      <Grid size={{
      xs: 12,
      sm: 6
    }}>
        <Typography variant="h6" component="div" id="users-default-spacing-header">
          Default Spacing
        </Typography>
        <List aria-labelledby="users-default-spacing-header">
          {[0, 1, 2, 3].map(value => <ListItem key={value} disablePadding secondaryAction={<IconButton title="message">
                  <MailIcon />
                </IconButton>}>
              <ListItemButton>
                <ListItemAvatar>
                  <Avatar size="m">
                    <UserIcon />
                  </Avatar>
                </ListItemAvatar>
                <ListItemText primary="List item" secondary="Secondary" />
              </ListItemButton>
            </ListItem>)}
        </List>
      </Grid>
      <Grid size={{
      xs: 12,
      sm: 6
    }}>
        <Typography variant="h6" component="div" id="users-dense-spacing-header">
          Dense Spacing
        </Typography>
        <List dense aria-labelledby="users-dense-spacing-header">
          {[4, 5, 6, 7].map(value => <ListItem key={value} disablePadding secondaryAction={<IconButton title="message">
                  <MailIcon />
                </IconButton>}>
              <ListItemButton>
                <ListItemAvatar>
                  <Avatar size="m">
                    <UserIcon />
                  </Avatar>
                </ListItemAvatar>
                <ListItemText primary="List item" secondary="Secondary" />
              </ListItemButton>
            </ListItem>)}
        </List>
      </Grid>
    </Grid>
}`,...i.parameters?.docs?.source}}};const gt=["_ListItemAvatar","_UserList"];export{e as _ListItemAvatar,i as _UserList,gt as __namedExportsOrder,It as default};
